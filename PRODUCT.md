# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Birincil: müşteri.** Kuzey Kıbrıs'ta (KKTC) yaşayan ve evinde ya da işyerinde bir ihtiyacı olan kişi. Örneğin Gazimağusa'da klimayı arızalanan biri. Amacı güvenilir bir hizmet vereni hızla bulmak, fiyatları karşılaştırmak ve işi sonuçlandırmaktır.

**İkincil: hizmet verenler** (ustalar, işletmeler). İş fırsatlarını görür, teklif verir, ilan yayınlar ve rezervasyonları yönetirler. **Admin** ise moderasyon yapar (talepler, teklifler, yorumlar, profil incelemesi). Tasarım kararlarında müşteri tarafı önceliklidir.

## Product Purpose

KKTC için iki taraflı bir yerel hizmet pazaryeri. Başarı, müşterinin ihtiyacından işin tamamlanmasına ve değerlendirmeye kadar sürtünmesiz ilerlemesidir.

**Mevcut aşama:** yatırımcı ve jüri demosu. Tüm kişi, işletme, teklif, yorum ve doğrulama verileri kurgusaldır. Ürün şu an ikna edici ve uçtan uca çalışan bir demo olarak değerlendirilmelidir.

## Positioning

- **İki yol tek üründe:** Müşteri bir talep açıp birden çok teklifi karşılaştırabilir (kabul edilince diğerleri "seçilmedi" olur) **ya da** fiyatı belli bir ilandan doğrudan rezervasyon isteyebilir.
- **Güven ve şeffaflık:** Dört boyutlu puanlı ve işe bağlı yorumlar vardır. Adres yalnızca talep sahibine ve seçilen hizmet verene gösterilir. Admin profil incelemesi yapar.
- Yerel bağlam: KKTC bölgeleri, TRY varsayılanıyla birlikte GBP ve EUR desteği, TR/EN arayüz.

## Operating Context

- Ana demo turu şöyledir: müşteri talep oluşturur, hizmet veren teklif gönderir, müşteri kabul eder, mesajlaşma, tamamlama ve değerlendirme gelir, admin işlemleri inceler. Alternatif akış: Hizmetler, ardından İncele, ardından Rezervasyon Talep Et, ardından ilan sahibinin onayı.
- Demo içinde hesap değiştirme (müşteri, hizmet veren, admin) sık kullanılan bir eylemdir.
- Mobil ve masaüstünde kullanılır. Masaüstünde fotoğraflı yatay arama, mobilde dikey arama ve kaydırılabilir kartlar vardır.

## Capabilities and Constraints

- Statik HTML, CSS ve vanilla JS ile yazılmış 22 sayfadan oluşur. Derleme, npm, CDN ve backend yoktur. Veri LocalStorage'da tutulur (`ada.v1`) ve ilk yüklemede `data/*.json` dosyalarından gelir. Sunucu gerekir (`python3 -m http.server`); `file://` ile açılmaz.
- Para birimleri TRY (varsayılan), GBP ve EUR'dur. Kur dönüşümü yoktur ve kazançlar para birimine göre ayrılır.
- Terimler: Talep, Teklif, İlan, Rezervasyon, Hizmet Veren, Müşteri, İş Fırsatları.
- Henüz olmayanlar: ödeme, komisyon, WhatsApp, gerçek kimlik ve belge doğrulaması, sunucu yetkilendirmesi. Profil onayı yalnızca bir demo incelemesidir ve doğrulama rozeti **vermez**.
- Acil hizmet filtresi bir zaman garantisi vermez.
- TR/EN çevirisi temel arayüzü kapsar. Bazı içerikler Türkçe kalır.
- Gelecekte backend'e geçiş planlanıyor (Supabase/PostgreSQL şeması README'de).

## Brand Commitments

- Ad: **AdaHizmet**. Logo: `assets/logo/ada.svg`.
- Birincil dil Türkçe, ikincil dil İngilizce.
- Inter ve Lucide yerel olarak dağıtılır (lisansları `assets/` altında).

## Evidence on Hand

- Kurgusal tohum verisi: 9 kategori, 36 hizmet veren, 56 ilan, 20 talep, 35 teklif, 72 yorum ve 10 mesaj (`data/`).
- Görseller `assets/images/` altında. Bunların bir kısmı yapay zekâ ile üretilmiştir ve kullanım hakları yayından önce teyit edilmelidir.
- **Yok:** gerçek kullanıcı, gerçek yorum, metrik, basın, gerçek doğrulama. Bunlar uydurulmamalı. Hukuki metinler henüz incelenmemiş taslaklardır.

## Product Principles

1. **Önce müşteri:** İhtiyaçtan sonuca giden yol en kısa ve en net yol olmalı.
2. **Güven, gösterilerek kazanılır:** Yorumlar, gizlilik ve şeffaf teklif karşılaştırması ön planda olmalı. Var olmayan doğrulama veya garanti ima edilmemeli.
3. **İki yol, tek zihin modeli:** Teklif almak ile doğrudan rezervasyon arasındaki fark her zaman anlaşılır olmalı.
4. **Demo uçtan uca çalışmalı:** Gösterilen her akış gerçekten tamamlanabilmeli.
5. **Yerel ve dürüst:** KKTC bağlamı (bölge, para birimi, dil) doğal görünmeli. Kurgusal veri gerçekmiş gibi sunulmamalı.
