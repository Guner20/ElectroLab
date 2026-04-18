# ⚡ ElectroLab - Kişisel Laboratuvar Envanter Takibi

ElectroLab, elektronik bileşenlerinizi (sensörler, geliştirme kartları, kablolar vb.) kolayca takip etmenizi sağlayan modern, hızlı ve kullanıcı dostu bir web uygulamasıdır.



## 🚀 Özellikler

Uygulama, temel bir envanter yönetiminden çok daha fazlasını sunar:

-   **📦 Tam CRUD Desteği:** Ürün ekleme, listeleme, güncelleme ve silme işlemleri.
-   **📊 Dashboard & İstatistikler:** SVG grafikler ile kategorilere göre ürün dağılımı, düşük stok uyarıları ve toplam envanter değeri.
-   **🔍 Akıllı Arama (Search-to-Show):** Arama yapmadığınız sürece liste gizli kalarak performans ve temiz bir UI sunar.
-   **➕➖ Hızlı Stok Güncelleme:** Kartlar üzerinden tek tıkla miktar artırma/azaltma.
-   **📝 Kullanım Geçmişi (Log):** Yapılan her işlemin (ekleme, silme, stok değişimi) zaman damgalı kaydı.
-   **📤 Veri Aktarımı:** Tüm envanteri **JSON** veya **CSV** formatında dışarı aktarma ve JSON olarak geri yükleme.
-   **📷 Görsel Destek:** Her bileşen için fotoğraf ekleme desteği.
-   **🏷️ Etiketleme:** Bileşenlerinizi etiketler (Breadboard, DIY, Robotics vb.) ile gruplandırma.
-   **☀️🌙 Karanlık/Aydınlık Mod:** Göz yormayan tema desteği (LocalStorage'da saklanır).
-   **🔔 Bildirimler:** İşlem sonuçlarını anlık olarak gösteren Toast bildirimleri.

## 🛠️ Kullanılan Teknolojiler

-   **Frontend:** ReactJS (Hooks, Context API)
-   **Build Aracı:** Vite
-   **Styling:** Tailwind CSS v4
-   **İkonlar:** Emoji & Custom SVG
-   **Veri Depolama:** Browser LocalStorage (Sunucu gerektirmez!)

## 📁 Proje Yapısı

```text
src/
 ┣ components/   # UI Bileşenleri (Form, Card, Dashboard, Chart vb.)
 ┣ context/      # Tema ve Bildirim yönetimi (Context API)
 ┣ interfaces/   # Veri modelleri ve yardımcı fonksiyonlar
 ┣ pages/        # Sayfa şablonları (Home.jsx)
 ┗ App.jsx       # Ana uygulama girişi
```

## ⚙️ Kurulum ve Çalıştırma

Projeyi yerel bilgisayarınızda çalıştırmak için:

1.  Repoyu klonlayın:
    ```bash
    git clone https://github.com/Guner20/ElectroLab.git
    ```
2.  Proje klasörüne girin:
    ```bash
    cd ElectroLab
    ```
3.  Bağımlılıkları yükleyin:
    ```bash
    npm install
    ```
4.  Geliştirme modunda çalıştırın:
    ```bash
    npm run dev
    ```
5.  Tarayıcınızda `http://localhost:5173` adresine gidin.

## 📄 Lisans

Bu proje bir eğitim çalışması kapsamında geliştirilmiştir. Özgürce kullanılabilir ve geliştirilebilir.

---

