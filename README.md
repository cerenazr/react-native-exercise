# Ders Görev Takip Uygulaması 🌸📚
Merhaba! Bu proje benim React Native öğrenirken yaptığım mobil uygulama ödevim. Ödev gereği kendi ders görevlerimizi ve günlük işlerimizi takip edebileceğimiz basit bir "To-Do" uygulaması geliştirdim.

## 📝 Uygulamanın Özellikleri
Hocamızın bizden istediği tüm zorunlu özellikleri bu projeye eklemeye çalıştım:
- Görevlerin başlığını ve açıklamasını yazabiliyorum. (Boş bırakırsam uyarı veriyor!)
- Her göreve Kategori (Okul, Ev, İş) ve Öncelik (Az, Normal, Acil) seçebiliyorum.
- Görevleri "Kaydet" butonuyla listeye ekleyebiliyorum.
- İstediğim görevi "Tamamla" diyerek üstünü çizebiliyor veya "Sil" diyerek tamamen silebiliyorum.
- Uygulamanın üstünde "Toplam", "Aktif" ve "Biten" görev sayılarını kendi kendine hesaplıyor.
- Filtre butonlarıyla görevleri "Sadece Aktif Olanlar" veya "Bitenler" diye süzebiliyorum.
- Tasarımını kendime göre pembe tonlarında ("pembesel") renklendirdim! Hazır şablon kullanmak yasak olduğu için sadece kendi `StyleSheet` kodlarımı kullandım.

## 🛠 Neler Kullandım?
- **React Native & Expo:** Projeyi telefonda çalıştırabilmek için.
- **State Yönetimi:** Görevleri ve filtreleri hafızada tutmak için bolca `useState` kullandım.
- **FlatList:** Görevleri alt alta dinamik bir şekilde yazdırmak için kullandım.
- **Modüler Yapı:** Kodlar çok karışmasın diye stilleri `styles.js` dosyasında, uygulamanın kendisini `App.js` dosyasında topladım.

## 🚀 Projeyi Çalıştırma (Hocalar İçin)
Eğer projemi test etmek isterseniz şu adımları izleyebilirsiniz:
1. Terminalden klasörün içine girip `npm install` yazın.
2. Ardından `npx expo start` komutunu çalıştırın.
3. Telefonunuzdaki **Expo Go** uygulamasını açıp ekrandaki QR kodu okutarak uygulamayı test edebilirsiniz.

---
*Not: Bu uygulama tamamen bir ders ödevi projesidir, yeni öğrendiğim bilgileri pratik etmek amacıyla yapılmıştır. İncelendiği için teşekkür ederim! ✨*
