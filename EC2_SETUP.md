# EC2 setup (Ubuntu) for React + Django + Nginx (no CI/CD)

This setup hosts both frontend and backend on the same EC2 instance:
- React static files served by Nginx at `/`
- Django served by Gunicorn on `127.0.0.1:8000`
- Nginx reverse proxy for Django at `/api/` and `/admin/`

Instance details for this project:
- Instance ID: `i-0376732738e91f4f6`
- Public IPv4: `3.26.177.133`
- App URL: `http://3.26.177.133` (instance ID is not a browser URL)

## 0) Connect to EC2

```bash
ssh -i /path/to/your-key.pem ubuntu@3.26.177.133
```

## 1) Install packages

```bash
sudo apt update
sudo apt install -y python3.12-venv python3-pip nginx nodejs npm rsync
```

## 2) Clone project

```bash
cd ~
git clone <your-repo-url> paymentcustomerapp
cd paymentcustomerapp
```

## 3) Backend environment file

```bash
cd ~/paymentcustomerapp/backend
cp .env.production.example .env.production
nano .env.production
```

Set at least:
- `DJANGO_SECRET_KEY`
- `DJANGO_ALLOWED_HOSTS` (for your IP: `3.26.177.133,127.0.0.1,localhost`)
- `DJANGO_CSRF_TRUSTED_ORIGINS` (for your IP: `http://3.26.177.133`)

## 4) Create and run backend

```bash
cd ~/paymentcustomerapp
chmod +x scripts/deploy_backend.sh scripts/deploy_frontend.sh
./scripts/deploy_backend.sh
```

On first run, this script may skip `gunicorn` restart until the service is installed in the next step.

## 5) Install Gunicorn systemd service

```bash
sudo cp ~/paymentcustomerapp/deploy/systemd/gunicorn.service /etc/systemd/system/gunicorn.service
sudo systemctl daemon-reload
sudo systemctl enable gunicorn
sudo systemctl restart gunicorn
sudo systemctl status gunicorn --no-pager
```

## 6) Build and deploy frontend

```bash
cd ~/paymentcustomerapp
REACT_APP_API_URL=/api ./scripts/deploy_frontend.sh
```

## 7) Configure Nginx

```bash
sudo cp ~/paymentcustomerapp/deploy/nginx/paymentcustomerapp.conf /etc/nginx/sites-available/paymentcustomerapp
sudo nano /etc/nginx/sites-available/paymentcustomerapp
```

`server_name` is already set to `3.26.177.133`. If needed, update it, then:

```bash
sudo ln -sf /etc/nginx/sites-available/paymentcustomerapp /etc/nginx/sites-enabled/paymentcustomerapp
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx
sudo systemctl status nginx --no-pager
```

## 8) Open firewall / security group

EC2 Security Group inbound rules:
- `22` (SSH) from your IP
- `80` (HTTP) from `0.0.0.0/0`
- `443` (HTTPS) from `0.0.0.0/0` (if SSL enabled)

Optional on instance (UFW):

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

## 9) Deploy updates later (manual)

```bash
cd ~/paymentcustomerapp
git pull --ff-only origin main
./scripts/deploy_backend.sh
REACT_APP_API_URL=/api ./scripts/deploy_frontend.sh
```

## 10) Optional SSL with Let's Encrypt

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```
