# AdaHizmet

Kuzey Kıbrıs için iki taraflı hizmet pazaryeri prototipi. Müşteri bir iş açıp teklifleri karşılaştırabilir veya fiyatı belirtilmiş bir ilandan rezervasyon isteyebilir. Tüm kişi, işletme, teklif, değerlendirme ve doğrulama verileri kurgusaldır.

## Çalıştırma

Klasörü VS Code ile açın ve index.html için **Open with Live Server** seçin. Alternatif olarak bu klasörde aşağıdaki komutu çalıştırın.

```sh
python3 -m http.server 8130 --bind 127.0.0.1
```

[Uygulamayı aç](http://127.0.0.1:8130/). Sunucuyu Ctrl+C ile durdurabilirsiniz. JSON verileri fetch ile okunduğu için doğrudan file:// açılışı desteklenmez. Node.js, npm, derleme, harici CDN ve backend gerekmez.

## Demo turu

1. **Giriş Yap → Müşteri** ile Ada Deniz hesabını açın. **Talep Oluştur** ile Gazimağusa'da Klima Servisi seçin. Yalnızca kurgusal bilgi kullanın.
2. **Hesap Değiştir → Hizmet Veren** ile Emre Koral hesabına geçin. **Yeni İş Fırsatları** altında talebi bulup teklif gönderin. Karşılaştırma için diğer hesaplardan Ali Günay veya Eren Koral ile ikinci teklif verebilirsiniz.
3. **Hesap Değiştir → Müşteri → Gelen Teklifler** bölümünde teklifi kabul edin. Diğer bekleyen teklifler seçilmedi olarak işaretlenir. Mesaj gönderin, işi tamamlayın ve değerlendirin.
4. **Admin** hesabında son işlemleri, talepleri, teklifleri ve yorumları inceleyin. Profil onayı demo incelemesidir. Kimlik doğrulama rozeti vermez.
5. Alternatif akış için **Hizmetler → İncele → Rezervasyon Talep Et** yolunu kullanın. İlan sahibinin hesabıyla Rezervasyonlarım bölümüne geçip isteği onaylayın veya reddedin.
6. **Kayıt Ol** ile oluşturduğunuz profiller Giriş Yap ekranındaki diğer hesaplar listesinde yer alır. Müşteri Paneli ve Hizmet Veren Paneli düğmeleri aynı hesabın rolünü değiştirir. Hesap Değiştir farklı bir kişiye geçer.

Aynı tarayıcı profili, alan adı ve portu kullanın. Site verilerini temizlemek o adresteki yerel demo kayıtlarını da siler. Başlangıç verilerini değiştirdiğinizde yeni bir port kullanarak kayıtları silmeden yeni bir örnek açabilirsiniz.

## Yapı ve kararlar

- 22 HTML dosyası bağımsız sayfa başlıkları, açıklamalar, Open Graph etiketleri ve ortak uygulama kabuğu içerir. js/app.js sayfayı seçer. js/components.js menü, form, modal, fotoğraf işleme ve güvenli metin yardımcılarını içerir.
- css/global.css temel değişkenleri, bileşenleri, ana sayfa, pazar, panel ve duyarlı görünüm kurallarını yükler. Masaüstünde fotoğraflı yatay arama, mobilde dikey arama ile kaydırılabilir hizmet kartları kullanıldı. Örnek ekranların altı kart fotoğrafı ayrıştırıldı. Diğer kategori görselleri, kapak ve portreler yapay zekâ ile üretildi. Yayından önce görsel kullanım haklarını teyit edin. Inter ve Lucide yerel dağıtılır, lisansları assets altındadır.
- js/config.js bölgeleri, para birimlerini ve ilk plan fiyatlarını tanımlar. Admin düzenlemeleri tarayıcıdaki kopyaya uygulanır. TRY varsayılandır. Teklif ve bütçeler GBP veya EUR da olabilir. Kur dönüşümü yoktur. Kazançlar para birimine göre ayrılır.
- js/storage.js tek LocalStorage erişim noktasıdır. İlk açılışta data altındaki yedi JSON dosyasından 9 kategori, 36 hizmet veren, 56 ilan, 20 talep, 35 teklif, 72 yorum ve 10 mesaj yüklenir. Tarayıcı anahtarı ada.v1 olarak tanımlıdır.
- js/search.js, filters.js ve favorites.js arama, filtreleme, sıralama, profil ve ilanları yönetir. auth.js kayıt, rol seçimi ve sekiz adımlı başvuruyu içerir. requests.js, offers.js ve reviews.js altı adımlı talep, teklif, rezervasyon ve değerlendirmeyi yönetir. dashboard.js, messaging.js ve admin.js panelleri, sohbetleri ve moderasyonu sağlar. i18n.js arayüz çevirilerini içerir.
- Ücretsiz plan aktiftir. Ücretli planlar örnek fiyatlarla gösterilir. Ödeme, komisyon ve WhatsApp bağlantısı gelecekteki entegrasyonlardır. Sosyal bağlantılar sayfa paylaşımı içindir. Yerel adresler dışarıdan açılamaz.

## Sınırlamalar

Bu bir tarayıcı demosudur. Gerçek oturum güvenliği, sunucu yetkilendirmesi, kimlik veya meslek belgesi doğrulaması, eşzamanlı çok kullanıcılı mesajlaşma, ödeme ve gerçek iş teslimi yoktur. Şifre ve belge istenmez. Kayıt telefon ve e-postası saklanmaz. Ad, örnek adres, mesaj ve yüklenen görseller bu tarayıcıda kalır. Arayüz adresi yalnızca talep sahibine ve seçilen hizmet verene gösterir. Aynı profilin yerel verilerine erişebilen biri veriyi okuyabilir veya değiştirebilir. Gerçek kişisel bilgi girmeyin. Paylaşılan sekmeler aynı oturumu kullanır. Eşzamanlı değişiklikler çakışabilir.

En fazla 4 MB boyutlu JPEG, PNG ve WebP yüklemeleri 720 piksele küçültülür. Tarayıcı kotası sınırlıdır. Büyük portföyler için dosya depolama gerekir. Acil hizmet filtresi zaman garantisi vermez ve kamu acil desteğinin yerine geçmez. Hukuki metinler inceleme bekleyen taslaklardır. TR/EN seçimi temel arayüz içindir. Bazı yardımcı açıklamalar, uyarılar, bilgi sayfaları ve örnek içerikler Türkçe kalır. Arama eşleşmesi yerel terimler ve sınırlı eş anlamlılar kullanır. Paketler dijital ilanlar için sabit fiyat çarpanları kullanır.

## Kontroller

- Tarayıcıda müşteri girişi, Gazimağusa klima arızası talebi, hizmet veren hesabında adres gizliliği, 1.250 TL teklif, müşteriye geçiş, kabul, işe bağlı mesaj, tamamlama, beş yıldızlı yorum, admin işlem geçmişi ve yorumun yenileme sonrası korunması doğrulandı.
- İlan oluşturma ve düzenleme, rezervasyon talebi ve onayı, favori kalıcılığı, yorum gizleme ve yeniden yayınlama, TR/EN geçişi, +90 542 biçiminde örnek kayıt ve sekiz adımlı başvuru denendi. İlk sürümde bulunan JavaScript sözdizimi hatası düzeltildi. Son tarayıcı kontrollerinde yeni konsol hatası görülmedi.
- Ana sayfa ve yönetim yorumları ekranında 320, 375, 390, 430, 768, 1024, 1440 ve 1920 piksel genişliklerinde belge taşması ölçülmedi. 375 ve 390 piksel mobil ana sayfa, 320 piksel sonuç ekranı ve masaüstü görsel olarak kontrol edildi. Her sayfa her cihazda incelenmedi.
- 22 HTML sayfası ve 31 panel sekmesi DOM benzetiminde oluşturuldu, yerel bağlantılar kontrol edildi. JS dosyaları sözdizimi kontrolünden geçti. Tüm filtre kombinasyonları, görsel yükleme sınırları, her moderasyon işlemi, tüm tarayıcılar ve ekran okuyucular test edilmedi.

## Backend geçişi

js/storage.js yerine asenkron bir API adaptörü koyun. Doğrudan nesne güncellemelerini sunucuda çalışan komutlara taşıyın. Supabase/PostgreSQL için aşağıdaki mantıksal tabloları kullanın. Her tabloda UUID id, createdAt, updatedAt ve status olmalı. Demo ilişkilerinden farklı olarak sunucuda yabancı anahtarlar, benzersizlik kısıtları ve işlem geçmişi kullanın.

| Varlık | İlişkiler ve kısıtlar |
| --- | --- |
| Users | Kimlik sağlayıcı hesabı, e-posta ve telefon özel |
| UserRoles | userId ve rol birlikte benzersiz |
| CustomerProfiles | userId benzersiz |
| ProviderProfiles | userId benzersiz, müsaitlik ve deneyim |
| Categories | Benzersiz kategori adı |
| Subcategories | categoryId, kategori içinde benzersiz ad |
| ServiceAreas | providerId ve bölge |
| ServiceListings | providerId, subcategoryId, fiyat ve paketler |
| ServiceRequests | customerId, subcategoryId, hedef ve seçilen providerId, özel adres |
| Offers | requestId, providerId, tutar ve para birimi |
| Bookings | customerId, providerId, listingId veya offerId, tarih |
| Conversations | Müşteri, hizmet veren, isteğe bağlı iş |
| Messages | conversationId, senderId, özel ek ve okunma tarihi |
| Reviews | bookingId benzersiz, müşteri, hizmet veren, dört puan ve yanıt |
| Favorites | userId ve tek bir profil veya ilan |
| Notifications | userId ve olay kaydı |
| Subscriptions | providerId ve plan |
| Transactions | bookingId veya subscriptionId, tutar, para birimi, benzersiz ödeme referansı |
| Reports | reporterId, hedef ve moderatör |
| VerificationRequests | providerId ve inceleyen admin |

Üretim öncesinde güvenli kimlik doğrulama, sunucu tarafı doğrulama ve rol yetkilendirmesi, satır düzeyi erişim denetimleri, özel dosya alanı, izinli bağlantılar ve gizlilik uyumu gereklidir. Teklif kabulünü tek veritabanı işlemiyle yapın. Tamamlanma ve değerlendirme izinlerini sunucuda doğrulayın. Adres ve iletişim bilgilerini herkese açık sorgulardan ayırın. Veri saklama ve silme süreçlerini, çalışma izinlerini ve hukuki metinleri uzmanlarla inceleyin. Ödeme bilgilerini istemciye kaydetmeden yetkili ödeme sağlayıcısının sayfasına yönlendirin.
