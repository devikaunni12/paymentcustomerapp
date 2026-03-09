#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="${PROJECT_ROOT:-$HOME/paymentcustomerapp}"
BACKEND_DIR="$PROJECT_ROOT/backend"
VENV_DIR="$BACKEND_DIR/.env"

cd "$BACKEND_DIR"

if [ ! -d "$VENV_DIR" ]; then
  python3 -m venv "$VENV_DIR"
fi

source "$VENV_DIR/bin/activate"
pip install --upgrade pip
pip install -r requirements.txt
python manage.py migrate --noinput
python manage.py collectstatic --noinput
deactivate

if systemctl list-unit-files --type=service | grep -q '^gunicorn\.service'; then
  sudo systemctl restart gunicorn
else
  echo "gunicorn.service is not installed yet. Skipping gunicorn restart."
fi

if systemctl is-active --quiet nginx; then
  sudo systemctl reload nginx
else
  echo "nginx is not active yet. Skipping nginx reload."
fi
