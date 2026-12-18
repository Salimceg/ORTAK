const en = () => db.lang === "en",
  t = (tr, english) => (en() ? english : tr);
const translations = {};
function translate(root = document.body) {
  if (!en()) return;
  root
    .querySelectorAll("[aria-label]")
    .forEach((x) =>
      x.setAttribute("aria-label", trText(x.getAttribute("aria-label"))),
    );
  document.title = trText(document.title.split(" | ")[0]) + " | AdaHizmet";
  let walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT),
    node;
  while ((node = walker.nextNode())) {
    let value = node.data.trim();
    if (!node.parentElement.closest("textarea,[data-original]"))
      node.data = node.data.replace(
        value,
        value
          .split(/( • | · |, )/)
          .map(trText)
          .join(""),
      );
  }
}
actions.lang = () => {
  db.lang = en() ? "tr" : "en";
  refresh();
};
const dictionary = `Ana Sayfa|Home
Hizmetler|Services
Hizmet Verenler|Professionals
İş Fırsatları|Job opportunities
Nasıl Çalışır?|How it works
Giriş Yap|Sign in
Kayıt Ol|Sign up
Hizmet Ver|Offer services
Hizmet Bul|Find services
Tüm KKTC|All North Cyprus
Klima Tamiri|AC repair
Klima Servisi|AC service
Ev Temizliği|House cleaning
Elektrikçi|Electrician
Nakliye|Moving
Boya Badana|Painting
Dijital Hizmetler|Digital services
Popüler Hizmetler|Popular services
Tüm hizmetler|All services
Ücretsiz Teklif Al|Get free quotes
Acil Hizmet Bul|Find urgent help
Talep oluştur|Create a request
Teklifleri karşılaştır|Compare quotes
Profesyonelini seç|Choose a professional
Doğrulanmış profesyoneller|Verified professionals
Ücretsiz teklif oluşturma|Free quotes
Şeffaf fiyatlandırma|Transparent pricing
Gerçek müşteri değerlendirmeleri|Real customer reviews
Yerel hizmet verenler|Local professionals
Öne Çıkan Hizmet Verenler|Featured professionals
Bölgenizde Hizmet Bulun|Find services near you
Yeteneklerini kazanca dönüştür.|Earn with your skills.
KKTC'nin her bölgesinden yeni müşterilere ulaş, hizmetlerini paylaş ve işini büyüt.|Reach new customers across North Cyprus, share your services and grow your business.
Ücretsiz Hizmet Veren Ol|Join as a professional for free
Sıkça Sorulan Sorular|Frequently asked questions
AdaHizmet nedir?|What is AdaHizmet?
KKTC’de müşterilerle yerel profesyonelleri buluşturan bir hizmet pazaryeridir.|A marketplace connecting customers with local professionals in North Cyprus.
Hizmet talebi oluşturmak ücretli mi?|Does it cost anything to post a request?
Hayır, talep oluşturmak ücretsizdir.|No, requests are free.
Nasıl teklif alabilirim?|How do I get quotes?
Ücretsiz Teklif Al ile talep oluştur. Gelen teklifleri panelinde karşılaştır.|Use Get free quotes to create a request and compare quotes in your dashboard.
Hizmet verenler nasıl doğrulanıyor?|How are professionals verified?
Demo rozetleri örnektir. Gerçek belge kontrolü yapılmaz.|Badges are illustrative. No documents are checked in this demo.
Nasıl hizmet veren olabilirim?|How can I offer services?
Hizmet Ver ile uzmanlık ve bölge bilgilerini ekle.|Select Offer services and enter your skills and location.
Hizmet ücretlerini kim belirliyor?|Who sets the price?
Fiyatı hizmet veren belirler. Kapsam ve konum fiyatı etkileyebilir.|The professional sets the price based on scope and location.
Bir sorun yaşarsam ne yapmalıyım?|How do I report a problem?
Profil veya yorumdaki bildir düğmesiyle yönetime ilet.|Use the report button on a profile or review.
Hakkımızda|About
İletişim|Contact
Hizmet Veren Ol|Become a professional
Yardım Merkezi|Help center
Kullanım Koşulları|Terms of use
Gizlilik Politikası|Privacy policy
Çerez Politikası|Cookie policy
Üyelik Planları|Membership plans
Üyelikler|Memberships
Ev ve Yaşam|Home and living
Ofis Temizliği|Office cleaning
Halı Yıkama|Carpet cleaning
Cam Temizliği|Window cleaning
Koltuk Yıkama|Upholstery cleaning
Tamirat ve Tadilat|Repairs and renovations
Su Tesisatçısı|Plumber
Marangoz|Carpenter
Çilingir|Locksmith
Mobilya Montajı|Furniture assembly
Beyaz Eşya Tamiri|Appliance repair
Nakliye ve Taşımacılık|Moving and transport
Evden Eve Nakliyat|House moving
Öğrenci Taşımacılığı|Student transport
Mobilya Taşıma|Furniture moving
Küçük Eşya Taşıma|Small moves
Kurye Hizmetleri|Courier services
Bahçe ve Dış Mekan|Garden and outdoors
Bahçe Bakımı|Gardening
Peyzaj|Landscaping
Havuz Temizliği|Pool cleaning
Ağaç Budama|Tree pruning
Eğitim|Education
Matematik Özel Ders|Math tutoring
İngilizce Özel Ders|English tutoring
Yazılım Eğitimi|Programming lessons
Müzik Eğitimi|Music lessons
Spor Eğitimi|Fitness training
Web Tasarım|Web design
Grafik Tasarım|Graphic design
Logo Tasarımı|Logo design
Sosyal Medya Yönetimi|Social media management
Yazılım Geliştirme|Software development
Çeviri|Translation
Araç Hizmetleri|Car services
Araç Yıkama|Car wash
Oto Elektrik|Auto electrician
Mobil Araç Bakım|Mobile car service
Oto Detaylandırma|Car detailing
Lastik Hizmetleri|Tyre services
Etkinlik ve Organizasyon|Events
Fotoğrafçılık|Photography
Video Çekimi|Videography
Organizasyon|Event planning
Günlük ve Ek Hizmetler|Everyday help
Günlük İş Desteği|Daily assistance
Evcil Hayvan Bakımı|Pet care
Alışveriş Desteği|Shopping help
Bilgisayar Tamiri|Computer repair
Teknik Destek|Technical support
Keşfet|Explore
İncele|View details
Ara|Search
Filtreler|Filters
Hizmet kategorisi|Service category
Tümü|All
Bölge|Region
Puan|Rating
Deneyim (yıl)|Experience (years)
Dil|Language
Doğrulanmış profil|Verified profile
Müsait|Available
Meşgul|Busy
Acil hizmet|Urgent service
Filtrele|Apply filters
Temizle|Reset
Sıralama|Sort by
Önerilenler|Recommended
En yüksek puan|Top rated
En düşük fiyat|Lowest price
En yüksek fiyat|Highest price
En yeni üyeler|Newest
Sonuç bulunamadı.|No results found.
Hizmet İlanları|Service listings
Profili Gör|View profile
Teklif İste|Request a quote
Mesaj Gönder|Send message
Rezervasyon Talep Et|Request booking
Profili Paylaş|Share profile
Profili Bildir|Report profile
Favorilere Ekle|Add to favorites
Favorilerden çıkar|Remove from favorites
Dahil olanlar|Included
Ek hizmetler|Extras
Hakkında|About
Portföy|Portfolio
Müşteri Yorumları|Customer reviews
Fiyat konuma ve iş detaylarına göre değişebilir.|Prices may vary by location and scope.
Hizmet kalitesi|Quality
Zamanında teslim|Timeliness
Fiyat performansı|Value
Yorumu Bildir|Report review
Hesap Değiştir|Switch account
Çıkış Yap|Sign out
Panelim|Dashboard
Müşteri|Customer
Hizmet Veren|Professional
Diğer demo hesapları|Other demo accounts
Hesaba Geç|Switch account
Demo hesapları · Gerçek kimlik doğrulaması yapılmaz. Şifre gerekmez.|Demo accounts · No authentication or password required.
Demo hesabı seç|Choose demo account
Ad|First name
Soyad|Last name
E-posta|Email
Telefon (+90 533 / 542)|Phone (+90 533 / 542)
E-posta ve telefon kaydedilmez.|Email and phone are not saved.
Hesap türü|Account type
Hizmet Almak İstiyorum|I need a service
Hizmet Vermek İstiyorum|I offer services
İşletme bilgileri|Business details
Hizmet kategorileri|Service categories
Ad veya işletme|Name or business
Bireysel|Individual
Profesyonel usta|Tradesperson
İşletme|Business
Hizmet şirketi|Service company
Ek kategori|Additional category
Bölgeler|Regions
Ek bölge|Additional region
Deneyim|Experience
Çalışma saatleri|Working hours
Hizmet fiyatları|Pricing
Başlangıç fiyatı ₺|Starting price ₺
Profil ve portföy|Profile and portfolio
Profil fotoğrafı|Profile photo
Doğrulama|Verification
Profil önizleme|Profile preview
Demo incelemesi iste|Request demo review
Kimlik ve mesleki yeterlilik doğrulanmadı. Belge yüklemeyin. Çalışmaya başlamadan önce gerekli çalışma izinlerini ve mesleki yeterlilik şartlarını ilgili kurumdan kontrol edin.|Identity and qualifications are unverified. Do not upload documents. Check permits and professional requirements with the relevant authorities.
Devam Et|Continue
Geri|Back
Kaydet|Save
Kapat|Close
Müşteri Paneli|Customer dashboard
Hizmet Veren Paneli|Provider dashboard
Genel Bakış|Overview
Taleplerim|My requests
Gelen Teklifler|Quotes received
Rezervasyonlarım|Bookings
Mesajlar|Messages
Favorilerim|Favorites
Değerlendirmelerim|My reviews
Bildirimler|Notifications
Profil Ayarları|Profile settings
Yeni İş Fırsatları|New opportunities
Tekliflerim|My quotes
Hizmet İlanlarım|My listings
Aktif İşler|Active jobs
Takvim|Calendar
Kazançlarım|Earnings
Aktif talepler|Active requests
Gelen teklifler|Incoming quotes
Planlanan hizmetler|Scheduled services
Tamamlanan işler|Completed jobs
Yeni iş fırsatları|New opportunities
Gönderilen teklifler|Quotes sent
Kabul edilen teklifler|Accepted quotes
Ortalama puan|Average rating
Tahmini kazanç|Estimated earnings
Talep Oluştur|Create request
İlan Oluştur|Create listing
Meşgul olarak işaretle|Mark as busy
Müsait olarak işaretle|Mark as available
Hizmet seçimi|Select a service
Ana kategori|Category
Alt kategori|Subcategory
Hizmet detayları|Service details
Hizmet başlığı|Service title
Hizmet açıklaması|Service description
Fotoğraf|Photo
Klima markası|AC brand
Klima sayısı|Number of AC units
Bakım mı, tamir mi?|Maintenance or repair?
Tamir|Repair
Bakım|Maintenance
Arıza açıklaması|Fault description
Oda sayısı|Rooms
Evin büyüklüğü (m²)|Floor space (m²)
Banyo sayısı|Bathrooms
Temizlik türü|Type of cleaning
Başlangıç bölgesi|Origin
Varış bölgesi|Destination
Eşya miktarı|Volume
Kat bilgisi|Floor
Asansör durumu|Lift access
Konum|Location
İlçe|District
Mahalle veya bölge|Neighborhood
Yaklaşık adres (kurgusal)|Approximate address (fictional)
Adres yalnızca seçtiğin hizmet verene gösterilir.|Only the selected professional can see your address.
Tarih ve aciliyet|Date and urgency
Tarih|Date
Bugün|Today
Yarın|Tomorrow
Bu hafta|This week
Belirli bir tarih|Specific date
Tarih konusunda esneğim|Flexible
Varış süresi garanti edilmez. Kamu acil yardım hizmetlerinin alternatifi değildir.|Arrival time is not guaranteed. This does not replace public emergency services.
Bütçe|Budget
Teklif almak istiyorum|Open to quotes
Belirli bütçe|Fixed budget
Bütçe aralığı|Budget range
Talebi kontrol et|Review your request
Tutar|Amount
Üst sınır|Maximum
Para birimi|Currency
Kategori|Category
Hizmet|Service
Başlık|Title
Açıklama|Description
Adres|Address
Acil|Urgent
Ücretsiz Talep Oluştur|Submit free request
Talep oluşturuldu|Request created
Talep güncellendi|Request updated
Düzenle|Edit
İptal Et|Cancel
Teklif Gönder|Send quote
Fiyat|Price
Teklif açıklaması|Quote description
Tahmini süre|Estimated duration
Müsait tarih|Available date
Teklif gönderildi|Quote sent
Teklifi Kabul Et|Accept quote
Teklifi Reddet|Reject quote
Açık|Open
Teklif Alınıyor|Receiving quotes
Hizmet Veren Seçildi|Provider selected
Devam Ediyor|In progress
Tamamlandı|Completed
İptal Edildi|Cancelled
Bekliyor|Pending
Onayla|Approve
Reddet|Reject
İşe Başla|Start job
Tamamlandı Olarak İşaretle|Mark as complete
Değerlendir|Review
Yorum|Review
Yorumu Gönder|Submit review
Yanıtla|Reply
Mesaj|Message
Gönder|Send
Talep Gönder|Send request
Paket|Package
Kapak fotoğrafı|Cover photo
Süre|Duration
Kullanıcılar|Users
Doğrulama Talepleri|Verification requests
Hizmet Talepleri|Service requests
Teklifler|Quotes
Rezervasyonlar|Bookings
Kategoriler|Categories
Yorumlar|Reviews
Şikayetler|Reports
Finans|Finance
Site Ayarları|Site settings
Askıya Al|Suspend
Etkinleştir|Activate
Profili Onayla|Approve profile
İlanı Kaldır|Remove listing
Kategori Ekle|Add category
Son işlemler|Recent activity
Gizle|Hide
Yayınla|Publish
Henüz kayıt yok.|No records yet.
Teklif Al|Get quotes
Favoriler|Favorites
Hesap|Account
Demo yönetimi · Gerçek erişim güvenliği sağlamaz.|Demo administration · No real access control.
Yerel demo · Mesajlar bu tarayıcıda saklanır. Gerçek zamanlı sunucu bağlantısı yoktur.|Local demo · Messages are stored in this browser without a live server.
Demo fiyatları. Ödeme alınmaz. Ücretli üyelik doğrulama sağlamaz.|Sample prices. No payments. Paid plans do not verify identity.
Yakında|Coming soon
Taslak · Profesyonel hukuki inceleme gerektirir.|Draft · Professional legal review required.`;
for (let line of dictionary.split("\n")) {
  let [k, v] = line.split("|");
  translations[k] = v;
}
const trText = (x) =>
  en() && Object.hasOwn(translations, x) ? translations[x] : x;
