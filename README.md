# Portfolio Web Sitesi

React, Vite, Tailwind CSS ve Framer Motion ile oluşturulmuş modern, minimal kişisel portfolio web sitesi.

## Özellikler

- 🎨 Minimal, temiz tasarım (beyaz arka plan)
- 📱 Tamamen responsive (mobil, tablet, masaüstü)
- ✨ Framer Motion ile akıcı animasyonlar
- 🎯 Blur efekti ile yapışkan navbar
- 🚀 Vite ile hızlı geliştirme
- 💼 Profesyonel bölümler: Ana Sayfa, Hakkımda, Projeler, İletişim
- 📧 İletişim formu ile email gönderme

## Teknoloji Yığını

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- JavaScript (ES6+)

### Backend
- Node.js
- Express
- MongoDB (Mongoose)
- Nodemailer (Email gönderme)

## Kurulum

### Frontend Kurulumu

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

3. Tarayıcınızda `http://localhost:5173` adresine gidin

### Backend Kurulumu

1. `server` klasörüne gidin:
```bash
cd server
```

2. Backend bağımlılıklarını yükleyin:
```bash
npm install
```

3. `.env` dosyası oluşturun:
```bash
# server/.env dosyası
MONGODB_URI=mongodb://localhost:27017/portfolio
# veya MongoDB Atlas için:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio

EMAIL_USER=guray.ozseker@outlook.com
EMAIL_PASS=your-app-password
PORT=3001
NODE_ENV=development
```

**Not:** Outlook için App Password oluşturmanız gerekiyor:
- Microsoft hesabınıza giriş yapın
- Güvenlik ayarlarından "App passwords" bölümüne gidin
- Yeni bir app password oluşturun ve `.env` dosyasına ekleyin

4. Backend sunucusunu başlatın:
```bash
npm start
# veya geliştirme modu için:
npm run dev
```

## Üretim için Build

### Frontend
```bash
npm run build
```

Oluşturulan dosyalar `dist` klasöründe olacaktır.

### Backend
Backend sunucusu production ortamında çalıştırılabilir (ör. PM2, Docker, vb.)

## Özelleştirme

### Kişisel Bilgileri Güncelleme

1. **Hero Bölümü** (`src/components/Hero.jsx`):
   - Başlık ve alt başlığı güncelleyin
   - Açıklama metnini değiştirin

2. **Hakkımda Bölümü** (`src/components/About.jsx`):
   - Biyografi metnini düzenleyin
   - Teknolojiler dizisini güncelleyin

3. **Projeler Bölümü** (`src/components/Projects.jsx`):
   - Projeler dizisini kendi projelerinizle değiştirin
   - GitHub linklerini güncelleyin

4. **İletişim Bölümü** (`src/components/Contact.jsx`):
   - E-posta adresini güncelleyin
   - GitHub kullanıcı adı/URL'ini güncelleyin

### Stil Özelleştirme

Proje Tailwind CSS kullanıyor. Renkler, boşluklar ve diğer tasarım token'larını `tailwind.config.js` dosyasından özelleştirebilirsiniz.

## Proje Yapısı

```
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── server/
│   ├── index.js
│   ├── package.json
│   └── .env
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## MongoDB Kurulumu

### Yerel MongoDB:
```bash
# MongoDB'yi başlatın
sudo systemctl start mongod
sudo systemctl enable mongod
```

### MongoDB Atlas (Önerilen):
1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) hesabı oluşturun
2. Yeni bir cluster oluşturun
3. Database User oluşturun
4. Network Access'te IP adresinizi ekleyin
5. Connection string'i `.env` dosyasına ekleyin

## İletişim Formu

İletişim formu, kullanıcıların mesajlarını hem MongoDB'ye kaydeder hem de e-posta adresinize gönderir:
- Mesaj MongoDB veritabanına kaydedilir
- Mesaj `guray.ozseker@outlook.com` adresine gönderilir
- Gönderenin e-posta adresi "Reply-To" olarak ayarlanır
- HTML formatında profesyonel bir e-posta şablonu kullanılır
- Email gönderilemese bile veritabanına kaydedilir

## VDS Sunucusu Deployment

Detaylı deployment rehberi için `DEPLOYMENT.md` dosyasına bakın.

## Lisans

MIT
