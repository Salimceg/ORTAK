---
name: AdaHizmet
description: KKTC yerel hizmet pazaryeri. Teklifleri karşılaştır ya da doğrudan rezervasyon iste.
colors:
  girne-harbor-blue: "#2563eb"
  harbor-deep: "#1d4ed8"
  harbor-mist: "#eff6ff"
  hero-wash: "#edf5ff"
  selected-wash: "#dbeafe"
  focus-sky: "#60a5fa"
  ink: "#0f172a"
  body-slate: "#475569"
  muted-slate: "#64748b"
  hairline: "#e2e8f0"
  paper: "#f8fafc"
  white: "#ffffff"
  success: "#10b981"
  success-text: "#047857"
  rating-amber: "#995700"
  warn: "#f59e0b"
  error: "#ef4444"
  danger-text: "#b91c1c"
  danger-wash: "#fef2f2"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(40px, 4.18vw, 60px)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.052em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(28px, 3vw, 40px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(23px, 2.4vw, 32px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  subtitle:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 550
    lineHeight: 1.55
  eyebrow:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.55
    letterSpacing: "1px"
  brand:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 760
    lineHeight: 1
    letterSpacing: "-1.3px"
rounded:
  sm: "9px"
  md: "10px"
  lg: "14px"
  xl: "16px"
  card: "18px"
  panel: "20px"
  pill: "24px"
  round: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  section: "44px"
  page-end: "72px"
components:
  button-primary:
    backgroundColor: "{colors.girne-harbor-blue}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.harbor-deep}"
    textColor: "{colors.white}"
  button-soft:
    backgroundColor: "{colors.harbor-mist}"
    textColor: "{colors.harbor-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
    height: "44px"
  button-soft-hover:
    backgroundColor: "{colors.selected-wash}"
  button-danger:
    backgroundColor: "{colors.danger-wash}"
    textColor: "{colors.danger-text}"
    rounded: "{rounded.md}"
    padding: "12px 18px"
    height: "44px"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "11px"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "22px"
  chip:
    textColor: "{colors.body-slate}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  search-bar:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.xl}"
    padding: "9px"
  side-nav-item-active:
    backgroundColor: "{colors.selected-wash}"
    textColor: "{colors.girne-harbor-blue}"
    rounded: "{rounded.sm}"
    padding: "10px"
  bubble-sent:
    backgroundColor: "{colors.girne-harbor-blue}"
    textColor: "{colors.white}"
    padding: "12px"
---

# Design System: AdaHizmet

## Overview

**Creative North Star: "Şeffaf Teklif Masası"**

AdaHizmet her şeyi açıkça önüne seren düzenli bir masa gibi davranır. Teklifler, fiyatlar, puanlar ve kimin ne zaman ne yaptığı tek bakışta okunur ve yan yana karşılaştırılabilir. Arayüz kalabalığı değil, netliği sunar. Beyaz kâğıt zemin, ince saç teli çizgileri ve tek bir güçlü mavi vurgu dikkati bir sonraki karara çeker.

Mavi yalnızca eylem ve seçimi işaret eder. Geri kalan her şey sakin slate tonlarında durur, böylece "ne yapmalıyım?" sorusunun cevabı her ekranda tek bir yerde parlar. Yumuşak köşeler ve neredeyse algılanmayan gölgeler sıcaklık verir ama süs olmaz. Derinlik, katman gösterisi için değil, kartları zeminden ayırmak için kullanılır.

Bilinçli olarak reddedilenler: kalabalık ilan siteleri (yoğun, reklamlı, bağıran listeler) ve jenerik SaaS şablonları (mor gradyanlar, cam efektleri, amaçsız ikon kartları).

**Key Characteristics:**
- Tek vurgu rengi (Girne Limanı Mavisi), geri kalanı slate nötrler
- Beyaz kartlar, 1px saç teli kenarlıklar ve neredeyse görünmez ambient gölge
- Inter tek aile, başlıklarda sıkı negatif harf aralığı
- Dokunma hedefleri en az 44px, sticky üst bar ve mobilde alt sekme çubuğu
- Gerçek fotoğraflar yumuşak köşelerle, dekoratif illüstrasyon yok

## Colors

Sakin bir slate zemin üzerinde tek bir kararlı mavi. Durum renkleri yalnızca anlam taşıdığında görünür.

### Primary
- **Girne Limanı Mavisi** (#2563eb): Birincil düğmeler, linkler, hover durumu, aktif öğe, marka yazısı, ikon vurguları, gönderilen mesaj balonu, istatistik rakamları. Sayfadaki "bir sonraki adım" sinyali.
- **Liman Derini** (#1d4ed8): Birincil düğme hover durumu, soft düğme metni, eyebrow etiketleri.
- **Liman Pusu** (#eff6ff): Soft düğme zemini, avatar zemini, adım ikonu dairesi.
- **Hero Yıkaması** (#edf5ff): Yalnızca ana sayfa hero zemini.
- **Seçim Yıkaması** (#dbeafe): Panel kenar menüsünde aktif öğe, soft hover.
- **Odak Gökyüzü** (#60a5fa): Yalnızca `:focus-visible` halkası.

### Neutral
- **Mürekkep** (#0f172a): Gövde metni, başlıklar, koyu CTA paneli, toast.
- **Gövde Slate** (#475569): Paragraf metni.
- **Sessiz Slate** (#64748b): İkincil bilgi, arama ikonları, yardımcı ikonlar.
- **Saç Teli** (#e2e8f0): Tüm kenarlıklar ve ayraçlar (`1px solid`).
- **Kâğıt** (#f8fafc): Footer, not kutuları, kenar paneller, sohbet geçmişi zemini.

### Status
- **Başarı** (#10b981) / **Başarı Metni** (#047857): Onay, uygunluk, olumlu durum metni.
- **Puan Kehribarı** (#995700): Yıldız puanı metni.
- **Uyarı** (#f59e0b): Uyarılar.
- **Hata** (#ef4444): Bildirim noktası, beğenilen kalp, hata. **Tehlike Metni** (#b91c1c) ve **Tehlike Yıkaması** (#fef2f2) yıkıcı eylem düğmesini oluşturur.

### Named Rules
**The One Harbor Rule.** Bir ekranda vurgu rengi yalnızca Girne Limanı Mavisi ailesidir. İkinci bir marka rengi eklenmez. Durum renkleri dekorasyon için kullanılmaz.

**The Earned Color Rule.** Yeşil, kehribar ve kırmızı yalnızca gerçek bir durumu (onay, puan, hata) bildirir. Hiçbiri "canlılık katmak" için kullanılmaz.

## Typography

**Display / Body / Label Font:** Inter (değişken ağırlık 100–900, yerel `woff2`, latin + latin-ext), yedeği `system-ui, sans-serif`. Tek aile ve hiyerarşi yalnızca boyut, ağırlık ve harf aralığıyla kurulur. Türkçe karakterler için latin-ext alt kümesi zorunludur.

### Hierarchy
- **Display** (700, clamp 40–60px, satır 1.1, -0.052em): Yalnızca ana sayfa hero başlığı. Vurgulu kelime `em` ile mavi yazılır, italik kullanılmaz.
- **Headline** (700, clamp 28–40px, 1.2, -0.035em): Sayfa `h1`.
- **Title** (700, clamp 23–32px, 1.2, -0.035em): Bölüm `h2`.
- **Subtitle** (700, 20px, 1.2, -0.035em): Kart ve alt bölüm `h3`.
- **Body** (400, 15px, 1.55): Tüm gövde metni.
- **Label** (550, 14px): Form etiketleri, düğmeler, navigasyon.
- **Eyebrow** (700, 13px, +1px aralık): Hero üstü bağlam etiketi, Liman Derini renginde.
- **Brand** (760, 28px, -1.3px): Yalnızca logo yazısı.

### Named Rules
**The Tight Headline Rule.** Başlıklar her zaman negatif harf aralığıyla yazılır (-0.035em, hero'da -0.052em). Gövde metni doğal aralıkta kalır.

## Layout

- **Konteyner:** `.wrap`, `min(90%, 1240px)` genişliğinde ortalanır.
- **Grid:** Kart ızgarası `repeat(auto-fit, minmax(min(100%, 295px), 1fr))`, aralığı 20px. Ana sayfadaki popüler kategoriler 3 sütun, aralık 28px × 22px. Pazar sayfası 245px filtre kenar çubuğu + içerik. Detay sayfası içerik + 315px sticky yan panel (top 98px). Aralık 28px.
- **Dikey ritim:** Sayfa içeriği 44px üst, 72px alt boşlukla başlar. Ana sayfa bölümleri arası 44px. Form ve yığınlar 16px aralıklı. Mobilde içerik üst boşluğu 24px, kart iç boşluğu 16px.
- **Üst bar:** Sticky, 80px yüksek, beyaz, alt kenarda saç teli çizgisi.
- **Mobil (≤760px):** Tek sütun. Sabit alt sekme çubuğu (11px etiketler, mavi ikonlar, safe-area dolgusu). Panel kenar menüsü yatay kaydırmalı satıra dönüşür. Footer'a 72px alt pay bırakılır.
- **Kırılım noktaları:** 350, 380, 760 (ana mobil sınır), 950, 1180, 1220, 1320, 1441px.

## Elevation & Depth

Neredeyse düz bir sistem. Kartlar, gölgeden çok beyaz zemin ve saç teli kenarlıkla ayrılır. Gölge yalnızca kenarlığa ortam desteği verir.

**Shadow Vocabulary:**
- **Kart Esintisi** (`0 4px 18px #0f172a06`): Tüm `article` ve `dialog` kartları. Algılanmayacak kadar hafiftir.
- **Arama Kaldırması** (`0 7px 25px #1e40731a`): Yalnızca hero arama çubuğu. Sayfanın tek gerçekten "yükselen" öğesi.
- **Modal Perdesi** (`#0f172a70` + `blur(4px)`): Dialog arka planı.

### Named Rules
**The One Lift Rule.** Belirgin gölge sayfada tek bir öğeye, birincil giriş noktasına (arama) aittir. Diğer kartlar kenarlıkla ayrılır, gölgeyle değil.

## Shapes

Yumuşak ama gevşek olmayan köşeler. Kontrol öğeleri ile kaplar arasında net bir yarıçap kademesi vardır:
- Kenar menü öğeleri 9px, düğme ve girdiler 10px, fotoğraflar 14px, arama çubuğu, yan paneller ve sohbet kutusu 16px, kartlar ve dialog 18px, koyu CTA paneli 20px, chip'ler 24px (hap), avatar ve ikon daireleri tam daire.
- Kenarlıklar her zaman `1px solid #e2e8f0`. Kalın veya renkli kenarlık yalnızca bilinçli vurguda kullanılır (teklif seçeneği düğmesi `#b7ccef`).
- Mesaj balonları gönderen tarafındaki alt köşeyi sıfırlar (`16px 16px 16px 0`, gönderilen için `16px 16px 0 16px`).
- Logo görseli köşesizdir.

## Components

### Buttons
*Net, dolgun ve her zaman parmak boyutunda.*
- **Primary** (`.btn`): Girne Limanı Mavisi zemin, beyaz metin, 10px köşe, 12px × 18px dolgu, en az 44px yükseklik, 14px/600. Hover: Liman Derini.
- **Soft** (`.soft`): Liman Pusu zemin, Liman Derini metin. Hover: Seçim Yıkaması. İkincil eylemler için.
- **Danger** (`.danger`): Tehlike Yıkaması zemin, Tehlike Metni. Yalnızca yıkıcı eylemler.
- **Teklif seçeneği** (`.quote-choice`): Beyaz zemin, `#b7ccef` kenarlık, Liman Derini metin. Ana sayfada "Teklif Al" seçeneği birincil "Hizmet Ara" düğmesinin yanında durur (48px yükseklik, 15px/650).
- **Plain** (`.plain`): Zeminsiz metin düğmesi. Hover'da mavi olur.
- Kart içi kompakt düğmeler 10px dolgu ve 13px yazı kullanır.
- Geçiş süresi 0.18s. Odak halkası 3px Odak Gökyüzü ve 2px boşluk.

### Inputs
Beyaz zemin, saç teli kenarlık, 10px köşe, 11px dolgu. Etiket üstte durur (14px/550, 6px aralık). Checkbox 19px ve mavi accent kullanır. Textarea en az 100px yüksekliktedir ve dikey yeniden boyutlanır.

### Hero Arama Çubuğu (Signature)
Beyaz, 16px köşe, `#dfe7f3` kenarlık ve Arama Kaldırması gölgesi. İçinde ikonlu iki alan vardır: hizmet ve bölge (bölge 200px, sol saç teli ayraçlı). Sağda büyük birincil düğme (16px yazı, 16px × 27px dolgu). Mobilde dikey yığına dönüşür.

### Chips
Hap biçimli (24px), `#cddbeb` kenarlık, yarı saydam `#f5f9ffbb` zemin, Gövde Slate metin, 13px/500. Hover: beyaz zemin ve mavi kenarlık. Hızlı kategori kısayolları için.

### Cards
Beyaz, 18px köşe, saç teli kenarlık, Kart Esintisi gölgesi, 22px dolgu (mobilde 16px). Ardışık kartlar arasında 16px boşluk bırakılır. Kategori kartları 1.74 oranlı 18px köşeli fotoğraf ve altında 19px/630 başlık kullanır. Hover'da görsel 4px yukarı kalkar (0.22s).

### Navigation
- **Üst bar:** Sticky beyaz bar. Marka solda, linkler ve araçlar sağda (14px). Aktif ve hover durumu mavi metin olarak gösterilir.
- **Mobil alt çubuk:** Sabit, beyaz, üst saç teli. İkon üstte etiket altta (11px), ikonlar mavi.
- **Panel kenar menüsü** (`.side`): Kâğıt zeminli 16px köşeli kutu. Öğeler 10px dolgu ve 9px köşe kullanır, aktif öğe Seçim Yıkaması zeminlidir. Mobilde yatay kaydırılır.

### Avatars & Status
Daire avatar (48px, üst barda 36px): Liman Pusu zemin, mavi baş harf (700). Puan Kehribarı ile puan, Başarı Metni ile olumlu durum gösterilir. Bildirim noktası 8px kırmızı dairedir. Favori kalbi 40px Kâğıt dairedir, beğenildiğinde kırmızı dolgu alır.

### Messaging
Sohbet geçmişi Kâğıt zeminli 16px köşeli kutudadır. Gelen balon beyaz ve saç teli kenarlıklıdır, gönderilen balon mavi ve beyaz metinlidir. Balon genişliği en fazla %80'dir. Zaman bilgisi %80 opaklıkta küçük metinle gösterilir.

### Feedback
- **Not kutusu** (`.note`): Kâğıt zemin, 13px `#52637b` metin, 10px köşe. Demo ve gizlilik uyarıları için.
- **Toast:** Mürekkep zemin, beyaz metin, 12px köşe. Alt ortada durur (alt çubuğun üstünde, 85px).
- **Dialog:** En fazla 540px genişlik, 30px dolgu, 18px köşe, bulanık Mürekkep perde.
- **CTA paneli:** Mürekkep zemin, 20px köşe, 36px dolgu. Paragraf metni `#dbeafe`.

## Do's and Don'ts

### Do:
- **Do** birincil eylemi Girne Limanı Mavisi (#2563eb) düğmeyle, ikincil eylemi Liman Pusu (#eff6ff) soft düğmeyle göster.
- **Do** kartları beyaz zemin, `1px solid #e2e8f0` kenarlık ve 18px köşeyle ayır.
- **Do** tüm etkileşimli öğelerde en az 44px yükseklik ve 3px `#60a5fa` odak halkası kullan.
- **Do** başlıklarda -0.035em harf aralığını koru.
- **Do** teklif, fiyat ve puan bilgisini yan yana karşılaştırılabilir hizada sun.
- **Do** gerçek fotoğrafları 14–18px köşelerle ve `object-fit: cover` ile kullan.

### Don't:
- **Don't** kalabalık ilan sitesi estetiğine kayma: yoğun listeler, bağıran rozetler, reklam alanı görünümlü bloklar kullanma.
- **Don't** jenerik SaaS kalıplarını kullanma: mor ya da çok renkli gradyanlar, cam (glassmorphism) efektleri, amaçsız ikon-kart ızgaraları.
- **Don't** ikinci bir vurgu rengi ekleme. Yeşil, kehribar ve kırmızıyı süs için kullanma.
- **Don't** kartlara belirgin gölge verme. Güçlü gölge yalnızca hero arama çubuğuna aittir.
- **Don't** Inter dışında bir yazı ailesi ekleme veya vurgu için italik kullanma. Vurgu mavi `em` ile yapılır.
