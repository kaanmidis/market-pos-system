# 🏪 MarketPOS – Satış, Stok ve Raporlama Sistemi

MarketPOS; küçük ve orta ölçekli işletmeler için geliştirilmiş,  
**satış (POS)**, **stok yönetimi** ve **detaylı raporlama** süreçlerini kapsayan  
backend ağırlıklı bir **market yönetim sistemidir**.

Proje; gerçek hayattaki kasa ve market senaryoları baz alınarak,  
**veri tutarlılığı**, **iş mantığı** ve **raporlama** odaklı şekilde geliştirilmiştir.

---

## 🚀 Kullanılan Teknolojiler

- **Backend:** Node.js, Express.js  
- **Veritabanı:** PostgreSQL  
- **ORM / Query:** Sequelize / node-postgres (pg)  
- **Frontend:** EJS, JavaScript, CSS  
- **Grafik & Analiz:** Chart.js  
- **Kimlik Doğrulama:** JWT  
- **Diğer:** dotenv  

---

## 📌 Temel Özellikler

### 🧾 Satış (POS) Sistemi
- Barkod ile ürün ekleme
- Ürün miktarı ayarlama
- Nakit / Kart ödeme
- Anlık toplam tutar hesaplama
- Satış sonrası stoktan otomatik düşme

### 📦 Stok Yönetimi
- Ürün ekleme ve düzenleme
- Anlık stok takibi
- **Kritik stok seviyesi**
- Biten ürünlerin listelenmesi

### 📊 Raporlama & Analiz
- Günlük ciro
- Toplam satış sayısı
- Ortalama sepet tutarı
- En çok satan ürünler
- Son 7 günlük satış trendi
- Ödeme türüne göre satış dağılımı (Nakit / Kart)
- PostgreSQL üzerinde **SUM, COUNT, GROUP BY** kullanılarak veri analizi

### 🧠 Yönetim Paneli
- Genel durum dashboard’u
- Grafik destekli analiz ekranları
- Ürün ve stok verilerinin merkezi yönetimi

---

## 📸 Uygulama Ekran Görüntüleri

> Görseller `gorseller/` klasörü altındadır.

### 📊 Yönetim Paneli & Raporlama
![Dashboard](gorseller/dashboard.png)

### 🛒 Satış (POS) Ekranı
![POS](gorseller/pos.png)

### 📦 Stok & Ürün Yönetimi
![Stok](gorseller/stok.png)

### 💳 Ödeme Akışı
![Odeme](gorseller/odeme.png)

---

## ⚙️ Kurulum (Local)

```bash
git clone https://github.com/kaanmidis/market-pos.git
cd market-pos
npm install
```

### `.env` Dosyası

```env
PORT=3000
DATABASE_URL=postgresql://username:password@localhost:5432/market_db
JWT_SECRET=your_secret_key
```

```bash
npm start
```

---
### Veritabanı Kurulumu

Proje için gerekli tablo yapıları `veri_tabani_kurulum.txt` dosyasında yer almaktadır.  
Dosya PostgreSQL üzerinde çalıştırıldığında; kullanıcı, firma, ürün, satış ve raporlama
yapıları otomatik olarak oluşturulur.

## 🧠 Bu Projede Neler Öğrendim?

- PostgreSQL ile **ilişkisel veri modeli** kurmayı
- Satış, ürün ve stok tabloları arasında veri tutarlılığı sağlamayı
- SQL kullanarak **tarih bazlı satış raporları** üretmeyi
- `GROUP BY`, `SUM`, `COUNT` gibi **aggregate fonksiyonlarla** veri analizi yapmayı
- POS sistemlerinde **anlık işlem ve toplam hesaplama** mantığını
- Backend projelerinde **iş mantığını önceliklendirmeyi**
- Gereksiz özellik eklemeden bir projeyi **tamamlamayı**

---

## 🎯 Proje Amacı

Bu proje; yalnızca CRUD işlemleri değil,  
**gerçek iş senaryoları**, **raporlama mantığı** ve  
**kurumsal backend bakış açısı** kazanmak amacıyla geliştirilmiştir.

---

## 👨‍💻 Geliştirici

**Kaan Mıdış**  
Bilgisayar Programcılığı Öğrencisi  
Node.js & Backend Odaklı Projeler

- GitHub: https://github.com/kaanmidis  
- LinkedIn: https://linkedin.com/in/kaan-mıdış-0a650a219
