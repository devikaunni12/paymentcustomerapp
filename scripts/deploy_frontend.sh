#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="${PROJECT_ROOT:-$HOME/paymentcustomerapp}"
FRONTEND_DIR="$PROJECT_ROOT/frontend"
FRONTEND_DEPLOY_DIR="${FRONTEND_DEPLOY_DIR:-/var/www/paymentcustomerapp/frontend}"

cd "$FRONTEND_DIR"

npm ci
REACT_APP_API_URL="${REACT_APP_API_URL:-/api}" npm run build

sudo mkdir -p "$FRONTEND_DEPLOY_DIR"
sudo rsync -a --delete build/ "$FRONTEND_DEPLOY_DIR/"
sudo chown -R www-data:www-data "$FRONTEND_DEPLOY_DIR"
sudo systemctl reload nginx
