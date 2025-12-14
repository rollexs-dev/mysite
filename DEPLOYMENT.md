# VDS Sunucusu Deployment Rehberi

Bu rehber, portfolio web sitenizi bir VDS (Virtual Dedicated Server) sunucusuna yüklemeniz için adım adım talimatlar içerir.

## Gereksinimler

- VDS sunucusu (Ubuntu 20.04/22.04 önerilir)
- Node.js (v18 veya üzeri)
- MongoDB (yerel veya MongoDB Atlas)
- Nginx (reverse proxy için)
- PM2 (process manager)
- Git

## 1. Sunucu Hazırlığı

### SSH ile bağlanın:
```bash
ssh root@your-server-ip
```

### Sistem güncellemeleri:
```bash
sudo apt update
sudo apt upgrade -y
```

### Node.js kurulumu:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

### MongoDB kurulumu (yerel kullanacaksanız):
```bash
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt update
sudo apt install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod
```

### Nginx kurulumu:
```bash
sudo apt install -y nginx
```

### PM2 kurulumu:
```bash
sudo npm install -g pm2
```

### Git kurulumu:
```bash
sudo apt install -y git
```

## 2. Proje Kurulumu

### Projeyi klonlayın:
```bash
cd /var/www
sudo git clone https://github.com/yourusername/portfolio.git
sudo chown -R $USER:$USER /var/www/portfolio
cd portfolio
```

### Frontend build:
```bash
npm install
npm run build
```

### Backend kurulumu:
```bash
cd server
npm install
```

### Environment dosyası oluşturun:
```bash
nano .env
```

`.env` dosyasına şunları ekleyin:
```env
MONGODB_URI=mongodb://localhost:27017/portfolio
# veya MongoDB Atlas için:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio

EMAIL_USER=guray.ozseker@outlook.com
EMAIL_PASS=your-app-password
PORT=3001
NODE_ENV=production
```

## 3. PM2 ile Backend'i Başlatma

```bash
cd /var/www/portfolio/server
pm2 start index.js --name portfolio-api
pm2 save
pm2 startup
```

PM2 komutları:
- `pm2 list` - Çalışan processleri listele
- `pm2 logs portfolio-api` - Logları görüntüle
- `pm2 restart portfolio-api` - Yeniden başlat
- `pm2 stop portfolio-api` - Durdur

## 4. Nginx Yapılandırması

### Nginx config dosyası oluşturun:
```bash
sudo nano /etc/nginx/sites-available/portfolio
```

Aşağıdaki yapılandırmayı ekleyin:
```nginx
# Frontend (React build)
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    root /var/www/portfolio/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Backend API proxy
    location /api {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Siteyi aktifleştirin:
```bash
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 5. SSL Sertifikası (Let's Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

Sertifika otomatik olarak yenilenecektir.

## 6. Firewall Yapılandırması

```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

## 7. MongoDB Atlas Kullanıyorsanız

1. MongoDB Atlas'ta cluster oluşturun
2. Database User oluşturun
3. Network Access'te sunucu IP'nizi ekleyin
4. Connection string'i `.env` dosyasına ekleyin

## 8. Güncelleme İşlemi

Projeyi güncellemek için:
```bash
cd /var/www/portfolio
git pull origin main
npm install
npm run build
cd server
npm install
pm2 restart portfolio-api
```

## 9. Log Yönetimi

### PM2 logları:
```bash
pm2 logs portfolio-api
```

### Nginx logları:
```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## 10. Yedekleme

### MongoDB yedekleme:
```bash
mongodump --out /backup/mongodb-$(date +%Y%m%d)
```

### Proje yedekleme:
```bash
tar -czf /backup/portfolio-$(date +%Y%m%d).tar.gz /var/www/portfolio
```

## Sorun Giderme

### Backend çalışmıyor:
```bash
pm2 logs portfolio-api
cd /var/www/portfolio/server
node index.js  # Manuel test
```

### Nginx hataları:
```bash
sudo nginx -t
sudo systemctl status nginx
```

### MongoDB bağlantı hatası:
```bash
sudo systemctl status mongod
mongosh  # MongoDB shell'e bağlan
```

## Güvenlik Notları

1. `.env` dosyasını asla Git'e commit etmeyin
2. Firewall kurallarını düzenli kontrol edin
3. SSL sertifikasının geçerliliğini kontrol edin
4. Düzenli yedekleme yapın
5. PM2 monit ile sistem kaynaklarını izleyin: `pm2 monit`

## İletişim

Sorun yaşarsanız log dosyalarını kontrol edin ve gerekirse destek alın.

