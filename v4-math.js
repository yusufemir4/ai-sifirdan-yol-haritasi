(function () {
  "use strict";
  const DATA = window.ROADMAP_DATA;
  if (!DATA) return;

  DATA.MATH_ROADMAP = {
    meta: {
      title: "İleri Düzey AI & Mühendislik Matematiği Yol Haritası",
      subtitle: "Lise matematiğinden TAÜ mühendislik temellerine, oradan araştırma düzeyinde yapay zekâ matematiğine sıfır-çöp, %100 doğrulanmış açık kaynaklı sistem",
      totalStages: 9,
      targetHorizon: "18–24 Ay (Lise → Araştırma)",
      corePhilosophy: "Milyonlarca yüzeysel video ve 'kısa yol' kursu yerine; kanıtlanmış üniversite dersleri, açık erişimli altın standart kitaplar, aktif problem çözümü (%55) ve Python/PyTorch doğrulamasıyla kalıcı matematiksel güç inşa etmek."
    },

    stages: [
      {
        id: "ms-0",
        stageNum: 0,
        badge: "Seviye M0",
        title: "Lise Matematiği Eksik Kapatma & Cebirsel Kas Hafızası",
        subtitle: "Fonksiyonlar, logaritma/üstel büyüme, trigonometri, analitik geometri ve temel türev/integral refleksleri",
        durationWeeks: 5,
        estimatedHours: 50,
        focusTags: ["temel", "muhendislik"],
        prerequisites: "Lise temel matematik bilgisi (eksikler olsa bile bu aşama kapatır)",
        tauBridge: "TAÜ 1. sınıf öncesi 'Vorkurs Mathematik' eşdeğeri. Almanca temel işlem, denklem (Gleichung), fonksiyon (Funktion) ve trigonometri (Trigonometrie) sözcük dağarcığını oturtur.",
        aiConnection: "Logaritmik kayıp fonksiyonları (log-loss), softmax içindeki üstel terimler (e^x), sinüzoidal/RoPE konum kodlamaları ve öğrenme oranı (learning rate) ölçeklemesi tamamen bu cebirsel reflekslerle okunur.",
        engineeringConnection: "TGU Racing elektrikli araçta AC motor fazörleri, 3-faz sinüs dalgaları, RC/RL şarj eğrileri ve sensör kalibrasyon dönüşümleri doğrudan trigonometri ve üstel fonksiyonlara dayanır.",
        skipWarning: "Lise YKS/AYT tarzı 'tuzak soru' ve ezber formül videolarında aylarca oyalanma! Amaç hız yarışması değil; cebirsel dönüşümleri hatasız ve sezgisel yapabilmek. 5 haftayı geçmeden M1'e geç.",
        milestoneProject: "Python (NumPy + Matplotlib) ile 3-fazlı bir inverter çıkış dalgasını (sin, cos, faz kayması) ve Softmax / Log-Loss fonksiyonlarının sıcaklık (temperature) değişimini çizen interaktif doğrulama defteri.",
        topics: [
          {
            id: "mt-0-1",
            title: "Fonksiyonlar, Polinomlar & Cebirsel Manipülasyon",
            concepts: ["Tanım & Değer Kümesi", "Bileşke & Ters Fonksiyon", "Çarpanlara Ayırma", "Eşitsizlikler & Mutlak Değer", "Rasyonel İfadeler"],
            practiceGoal: "En az 60 cebirsel sadeleştirme, eşitsizlik ve ters fonksiyon sorusunu kâğıt-kalemle sıfır işlem hatasıyla çöz.",
            masteryCheck: "Verilen bir f(g(x)) bileşkesinin tanım kümesini ve tersini kâğıt üzerinde 2 dakikada bulup Python grafiğiyle doğrulayabiliyor musun?"
          },
          {
            id: "mt-0-2",
            title: "Üstel, Logaritma & Büyüme Sezgisi",
            concepts: ["Üstel Fonksiyon (e^x)", "Doğal Logaritma (ln x)", "Logaritma Kuralları", "Üstel Büyüme & Sönümleme", "Log-Ölçek (Log-Scale)"],
            practiceGoal: "40 adet üstel/logaritmik denklem ve dönüşüm sorusu çöz; log(ab) = log a + log b özelliğinin çarpımları toplama nasıl çevirdiğini 5 örnekle göster.",
            masteryCheck: "Neden derin öğrenmede olasılıkların çarpımı yerine log-olasılıkların toplamının (log-likelihood) kullanıldığını cebirsel olarak açıklayabiliyor musun?"
          },
          {
            id: "mt-0-3",
            title: "Trigonometri, Birim Çember & Fazör Temeli",
            concepts: ["Radyan & Birim Çember", "sin/cos/tan Özdeşlikleri", "Toplam-Fark Formülleri", "Periyot, Genlik & Faz Kayması", "Karmaşık Sayılar & Euler Formülü Girişi"],
            practiceGoal: "Temel trigonometrik özdeşlikleri ezberlemeden birim çemberden türet; 35 adet denklem ve dalga fazı sorusu çöz.",
            masteryCheck: "cos(a - b) formülünü kullanarak 120° faz farklı 3 sinüs dalgasının toplamının neden her an sıfır olduğunu kâğıt üzerinde gösterebiliyor musun?"
          },
          {
            id: "mt-0-4",
            title: "Analitik Geometri, Vektör Girişi & Lise Kalkülüs Tekrarı",
            concepts: ["Doğru & Düzlem Denklemleri", "Öklid Uzaklığı & Norm", "2B/3B Vektör Toplamı & İç Çarpım", "Eğim = Türev Sezgisi", "Alan = İntegral Sezgisi"],
            practiceGoal: "30 analitik geometri/vektör sorusu ve 20 temel türev-integral tekrar alıştırması çöz.",
            masteryCheck: "İki 2B vektör arasındaki açının kosinüsünü iç çarpım formülüyle hesaplayıp bunun yapay zekâdaki 'cosine similarity' ile birebir aynı olduğunu gösterebiliyor musun?"
          }
        ],
        primaryResources: [
          {
            title: "Precalculus (İnteraktif Alıştırma & Ustalaşma)",
            author: "Khan Academy",
            url: "https://www.khanacademy.org/math/precalculus",
            format: "İnteraktif",
            level: "Lise → Üniversite Geçiş",
            whyBest: "Eksik olduğun alt başlığı nokta atışı tespit eder; pasif izleme yerine zorunlu alıştırmalarla cebirsel kas hafızası kazandırır.",
            howToStudy: "Önce her ünitenin 'Unit Test'ini çöz. %90 üzeri aldığın üniteyi atla; sadece eksik çıktığın (ör. Trigonometry, Complex Numbers, Vectors) modülleri tamamla.",
            freeStatus: "%100 Ücretsiz"
          },
          {
            title: "Precalculus 2e (Açık Erişimli Ders Kitabı)",
            author: "Jay Abramson / OpenStax (Rice University)",
            url: "https://openstax.org/details/books/precalculus-2e",
            format: "Açık Kitap/PDF",
            level: "Üniversite Hazırlık",
            whyBest: "Üniversite standartlarında temiz anlatım, bol çözümlü örnek ve yasal ücretsiz PDF; lise ezberinden akademik dile geçişi sağlar.",
            howToStudy: "Chapter 1 (Functions), Chapter 4 (Exponential & Logarithmic), Chapter 5-7 (Trigonometry) ve Chapter 8.8 (Vectors) bölüm sonu tek sayılı soruları çöz.",
            freeStatus: "Ücretsiz Açık PDF & Web (CC BY 4.0)"
          },
          {
            title: "Paul's Online Math Notes — Algebra & Review",
            author: "Paul Dawkins (Lamar University)",
            url: "https://tutorial.math.lamar.edu/",
            format: "Açık Kitap/PDF",
            level: "Üniversite Temel",
            whyBest: "Sıfır gereksiz hikâye, adım adım çözümlü pratik problemler ve indirilebilir efsanevi 'Cheat Sheets' (Cebir & Trigonometri özet sayfaları).",
            howToStudy: "Algebra notlarındaki Exponents, Logarithms, Inequalities bölümlerini tara; her konudan 10'ar practice problem çöz ve Cheat Sheet'leri çalışma masana indir.",
            freeStatus: "%100 Ücretsiz Web & PDF"
          }
        ]
      },

      {
        id: "ms-1",
        stageNum: 1,
        badge: "Seviye M1",
        title: "Matematiksel Mantık, Kümeler & İspat Dili",
        subtitle: "Üniversite matematiğinin gerçek giriş kapısı: önermeler, niceleyiciler, tümevarım, çelişkiyle ispat ve fonksiyon bijeksiyonları",
        durationWeeks: 5,
        estimatedHours: 55,
        focusTags: ["temel", "arastirma"],
        prerequisites: "Seviye M0 (temel cebir ve fonksiyon okuryazarlığı)",
        tauBridge: "Alman üniversitelerinde ve TAÜ'de 1. sınıfta öğrencilerin en çok zorlandığı 'Beweisführung' (ispat yapma) şokunu hazırlık yılında tamamen ortadan kaldırır.",
        aiConnection: "Araştırma makalelerindeki 'Theorem 1', 'Lemma 2', '∀ε > 0 ∃δ > 0', yakınsama garantileri ve optimizasyon sınırlarını (bounds) okuyabilmenin tek yolu ispat dilini bilmektir.",
        engineeringConnection: "Dijital mantık devreleri, sonlu durum makineleri (FSM), batarya yönetim sistemi (BMS) güvenlik kuralları ve formal doğrulama mantığı doğrudan önermeler mantığına dayanır.",
        skipWarning: "İspat okumayı 'sadece saf matematikçiler için' sanıp atlama! İspat dili bilmeden Lineer Cebir (Axler) veya Gerçek Analiz (TAÜ Analysis I) duvarına çarparsın.",
        milestoneProject: "Lean 4 Natural Number Game'de toplama, çarpma ve üs dünyalarını tamamla + kendi elinle yazılmış 20 tam ispatlık (doğrudan, çelişkiyle, tümevarım) Markdown/LaTeX ispat defteri oluştur.",
        topics: [
          {
            id: "mt-1-1",
            title: "Önermeler Mantığı, Doğruluk Tabloları & Niceleyiciler (∀, ∃)",
            concepts: ["Mantıksal Bağlaçlar (∧, ∨, ¬, ⇒, ⇔)", "De Morgan Kuralları", "Evrensel Niceleyici (∀)", "Varlıksal Niceleyici (∃)", "Niceleyici Olumsuzlaması"],
            practiceGoal: "Book of Proof Bölüm 2'den 30 mantık/niceleyici olumsuzlaması alıştırması çöz.",
            masteryCheck: "'∀ε > 0, ∃N ∈ ℕ, ∀n ≥ N : |a_n - L| < ε' ifadesinin mantıksal olumsuzunu (negation) hatasız ve mekanik olarak yazabiliyor musun?"
          },
          {
            id: "mt-1-2",
            title: "Kümeler, Bağıntılar & Fonksiyon Bijeksiyonları",
            concepts: ["Alt Küme & Kuvvet Kümesi", "Kartezyen Çarpım", "Denklik Bağıntısı (Equivalence Relation)", "Birebir (Injektiv) & Örten (Surjektiv)", "Bijeksiyon & Kardinalite"],
            practiceGoal: "25 adet küme eşitliği, denklik sınıfı ve birebir/örten fonksiyon ispatı yaz.",
            masteryCheck: "İki bijektif fonksiyonun bileşkesinin de bijektif olduğunu sıfırdan, her adımı gerekçelendirerek ispatlayabiliyor musun?"
          },
          {
            id: "mt-1-3",
            title: "Doğrudan İspat, Karşıt Ters & Çelişkiyle İspat",
            concepts: ["Doğrudan İspat (Direct Proof)", "Karşıt Ters (Kontrapozitif)", "Çelişkiyle İspat (Widerspruchsbeweis)", "Durum Analizi (Case Analysis)", "Karşı Örnek (Counterexample)"],
            practiceGoal: "Book of Proof Bölüm 4–7'den her yöntem için en az 8'er adet olmak üzere toplam 25 tam ispat yaz.",
            masteryCheck: "√2'nin irrasyonel olduğunu ve asal sayıların sonsuz olduğunu ezbere değil, çelişki mantığını kurarak baştan sona yazabiliyor musun?"
          },
          {
            id: "mt-1-4",
            title: "Matematiksel Tümevarım & Ayrık Matematik Temeli",
            concepts: ["Zayıf Tümevarım (Vollständige Induktion)", "Güçlü Tümevarım", "İyi Sıralama İlkesi", "Güvercin Yuvası İlkesi", "Temel Sayma & Binom Teoremi"],
            practiceGoal: "20 tümevarım ispatı (toplam formülleri, eşitsizlikler, bölünebilirlik) + Lean 4 Natural Number Game ilk 4 dünyayı bitir.",
            masteryCheck: "Bernoulli eşitsizliğini ((1+x)^n ≥ 1 + nx, x ≥ -1) tümevarımla ispatlayıp her adımın hangi hipotezi kullandığını işaretleyebiliyor musun?"
          }
        ],
        primaryResources: [
          {
            title: "Book of Proof (3rd Edition)",
            author: "Richard Hammack (Virginia Commonwealth University)",
            url: "https://people.vcu.edu/~rhammack/BookOfProof/",
            format: "Açık Kitap/PDF",
            level: "Üniversite 1. Sınıf Giriş",
            whyBest: "Liseden üniversite düzeyinde ispat yazmaya geçiş için dünyadaki en berrak, kendi kendine çalışmaya uygun açık erişimli ders kitabıdır.",
            howToStudy: "Bölüm 1–12 arasını sırayla oku. Her bölüm sonundaki tek sayılı egzersizleri kâğıda tam cümlelerle yazıp kitabın sonundaki çözümlerle kıyasla.",
            freeStatus: "%100 Ücretsiz Resmi PDF (CC BY-NC-ND)"
          },
          {
            title: "MIT 6.042J — Mathematics for Computer Science",
            author: "Tom Leighton, Marten van Dijk & Eric Lehman (MIT OCW)",
            url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
            format: "Ücretsiz Ders",
            level: "Lisans Temel",
            whyBest: "İspat tekniklerini bilgisayar bilimi, graflar, asimptotik analiz ve ayrık olasılıkla birleştirir; tam ders videoları ve açık ders kitabı içerir.",
            howToStudy: "Unit 1 (Proofs) ve Unit 2 (Structures) ders videolarını izle, ilgili problem setlerinden en az 6'sını çöz.",
            freeStatus: "%100 Ücretsiz MIT OCW"
          },
          {
            title: "Natural Number Game (Lean 4)",
            author: "Kevin Buzzard & Jon Eugster (HHU Düsseldorf)",
            url: "https://adam.math.hhu.de/#/g/leanprover-community/NNG4",
            format: "İnteraktif",
            level: "Başlangıç → İleri Mantık",
            whyBest: "İspat yapmayı bir bilgisayar oyununa çevirir; her mantıksal adımı Lean 4 derleyicisi anında doğrular, kendini kandırmana izin vermez.",
            howToStudy: "Tutorial, Addition, Multiplication, Power ve Implication dünyalarını tarayıcıda tamamla.",
            freeStatus: "%100 Ücretsiz Tarayıcı İçi"
          }
        ]
      },

      {
        id: "ms-2",
        stageNum: 2,
        badge: "Seviye M2",
        title: "Tek & Çok Değişkenli Kalkülüs — Analysis I & II",
        subtitle: "Limit, türev, integral, Taylor serileri, kısmi türev, gradyan, Jacobian, Hessian, çok katlı integral ve vektör analizi",
        durationWeeks: 14,
        estimatedHours: 150,
        focusTags: ["temel", "ai", "muhendislik"],
        prerequisites: "Seviye M0 & M1",
        tauBridge: "TAÜ Elektrik-Elektronik, Mekatronik ve Bilgisayar Mühendisliği 1. ve 2. yarıyıldaki 'Analysis I' ve 'Analysis II' derslerinin %100 omurgasıdır.",
        aiConnection: "Geri yayılım (backpropagation) çok değişkenli zincir kuralıdır; gradyan inişi en dik iniş yönüdür; Hessian ikinci mertebe eğriliği ve eyer noktalarını (saddle points) açıklar; Taylor serileri optimizasyon analizinin temelidir.",
        engineeringConnection: "Elektrik motorunda tork-hız-güç integralleri, ısı dağılımı gradyanları, Maxwell denklemlerinde diverjans/rotasyonel ve sensör sinyallerinin anlık değişim hızları kalkülüsle modellenir.",
        skipWarning: "Sadece 100 farklı belirsiz integral hilesi çözmekle vakit kaybetme! Önemli olan: türevin yerel doğrusal yaklaşım (linear approximation) olduğu, Taylor açılımı ve çok değişkenli gradyan/Jacobian sezgisi.",
        milestoneProject: "Python + NumPy ile (PyTorch kullanmadan) çok değişkenli bir fonksiyonun sayısal ve analitik gradyanını, Hessian matrisini ve 2B seviye eğrileri (contour plot) üzerinde gradyan iniş yolunu çizen görselleştirici.",
        topics: [
          {
            id: "mt-2-1",
            title: "Limit, Süreklilik, Türev & Tek Değişkenli Optimizasyon",
            concepts: ["ε-δ Limit Sezgisi", "Türev & Zincir Kuralı", "Ortalama Değer Teoremi (MWST)", "Yerel/Global Ekstremum", "L'Hôpital & Doğrusal Yaklaşım"],
            practiceGoal: "MIT 18.01SC Unit 1–2 problem setlerinden en az 50 türev, ilişkili oran (related rates) ve optimizasyon problemi çöz.",
            masteryCheck: "Bir fonksiyonun x_0 noktasındaki 1. derece Taylor yaklaşımını yazıp zincir kuralını bir hesaplama grafiği (computation graph) üzerinde gösterebiliyor musun?"
          },
          {
            id: "mt-2-2",
            title: "Riemann İntegrali, Kalkülüsün Temel Teoremi & Teknikler",
            concepts: ["Riemann Toplamları", "Kalkülüsün Temel Teoremi", "Değişken Değiştirme (Substitution)", "Kısmi İntegrasyon (Partielle Integration)", "Genelleştirilmiş İntegraller"],
            practiceGoal: "MIT 18.01SC Unit 3–4'ten 45 integral ve alan/hacim/iş hesaplama sorusu çöz.",
            masteryCheck: "Kısmi integrasyon formülünü çarpım türevinden 10 saniyede türetip olasılıkta beklenti (expected value) integrallerine uygulayabiliyor musun?"
          },
          {
            id: "mt-2-3",
            title: "Sonsuz Seriler, Yakınsama & Taylor / Maclaurin Açılımları",
            concepts: ["Geometrik & Harmonik Seri", "Oran & Karşılaştırma Testleri", "Kuvvet Serileri & Yakınsama Yarıçapı", "Taylor Polinomları", "Lagrange Kalan Terimi"],
            practiceGoal: "e^x, sin(x), cos(x), ln(1+x) ve 1/(1-x) serilerini sıfırdan türet; 30 yakınsama ve Taylor yaklaşım problemi çöz.",
            masteryCheck: "Euler formülünü (e^(iθ) = cos θ + i sin θ) Taylor serileri üzerinden doğrudan ispatlayabiliyor musun?"
          },
          {
            id: "mt-2-4",
            title: "Çok Değişkenli Kalkülüs: Gradyan, Jacobian, Hessian & Vektör Analizi",
            concepts: ["Kısmi Türev & Yönlü Türev", "Gradyan (∇f) & Seviye Eğrileri", "Jacobian & Hessian Matrisleri", "Lagrange Çarpanları", "Çok Katlı İntegral, Diverjans & Stokes/Gauss Sezgisi"],
            practiceGoal: "MIT 18.02SC'den 45 adet çok değişkenli türev, Lagrange optimizasyonu ve çift/üçlü integral problemi çöz.",
            masteryCheck: "∇f vektörünün neden daima seviye eğrilerine dik ve en hızlı artış yönünde olduğunu yönlü türev (directional derivative) iç çarpımıyla kanıtlayabiliyor musun?"
          }
        ],
        primaryResources: [
          {
            title: "MIT 18.01SC — Single Variable Calculus",
            author: "David Jerison (MIT OpenCourseWare)",
            url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
            format: "Ücretsiz Ders",
            level: "Üniversite 1. Sınıf",
            whyBest: "Kendi kendine çalışanlar için tasarlanmış 'Scholar' sürümü: tam ders videoları, çözüm videoları, ders notları ve sınavlar bir arada.",
            howToStudy: "Unit 1–5 sırasıyla izle. Her ders sonrası Recitation videosunu izlemeden önce kendi başına en az 5 problem dene.",
            freeStatus: "%100 Ücretsiz MIT OCW"
          },
          {
            title: "MIT 18.02SC — Multivariable Calculus",
            author: "Denis Auroux (MIT OpenCourseWare)",
            url: "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
            format: "Ücretsiz Ders",
            level: "Üniversite 1–2. Sınıf",
            whyBest: "Denis Auroux'nun geometrik anlatımı benzersizdir; kısmi türev, gradyan, Lagrange çarpanları ve vektör alanlarını kristal netliğinde öğretir.",
            howToStudy: "Unit 1 (Vectors/Matrices) ve Unit 2 (Partial Derivatives) üzerine ekstra ağırlık ver; Unit 3–4'te çok katlı integral ve vektör teoremlerini tamamla.",
            freeStatus: "%100 Ücretsiz MIT OCW"
          },
          {
            title: "Essence of Calculus (Görsel Sezgi Serisi)",
            author: "Grant Sanderson (3Blue1Brown)",
            url: "https://www.3blue1brown.com/lessons",
            format: "Video + Not",
            level: "Sezgi & Görselleştirme",
            whyBest: "Formüllerin arkasındaki geometrik gerçeği görselleştirir; MIT derslerine başlamadan önce zihinsel harita kurmak için rakipsizdir.",
            howToStudy: "Her MIT ünitesine başlamadan önce ilgili 3Blue1Brown videosunu (Essence of Calculus) 15 dakikada izle, ardından MIT ile problem çöz.",
            freeStatus: "%100 Ücretsiz"
          },
          {
            title: "Mathe für Nicht-Freaks: Analysis 1 (Almanca)",
            author: "Serlo / Wikibooks Topluluğu",
            url: "https://de.wikibooks.org/wiki/Mathe_f%C3%BCr_Nicht-Freaks:_Analysis_1",
            format: "Açık Kitap/PDF",
            level: "Alman Üniversitesi 1. Sınıf",
            whyBest: "Alman üniversitelerinin (ve TAÜ'nün) titiz Analysis 1 müfredatını anlaşılır Almanca ile anlatır; hem Almanca matematik dilini hem ispat kültürünü kazandırır.",
            howToStudy: "MIT 18.01SC'de bir konuyu bitirdikten sonra aynı konunun Almanca tanımlarını ve teorem ifadelerini buradan oku (haftada 2 saat).",
            freeStatus: "%100 Ücretsiz Açık Lisans (CC BY-SA)"
          }
        ]
      },

      {
        id: "ms-3",
        stageNum: 3,
        badge: "Seviye M3",
        title: "Lineer Cebir & Matris Kalkülüsü — Lineare Algebra I & II",
        subtitle: "Vektör uzayları, rank/çekirdek, ortogonallik, özdeğer/özvektör, SVD, PCA, pozitif tanımlı matrisler ve derin öğrenme için matris kalkülüsü",
        durationWeeks: 12,
        estimatedHours: 140,
        focusTags: ["temel", "ai", "muhendislik"],
        prerequisites: "Seviye M1 & M2 (kısmi türev ve ispat temeli)",
        tauBridge: "TAÜ 1. ve 2. yarıyıldaki 'Lineare Algebra I & II' derslerinin tam karşılığı. 'Eigenwert', 'Kern', 'Bild', 'Skalarprodukt', 'Singulärwertzerlegung' kavramlarına hakimiyet sağlar.",
        aiConnection: "Modern yapay zekânın kalbidir: Transformer Attention (QK^T V), embedding uzayları, LoRA düşük-rank (low-rank) ayrıştırmaları, PCA boyut indirgeme, ağırlık başlatma spektrumu ve matris geri yayılımı.",
        engineeringConnection: "3-faz motor kontrolünde Clarke & Park dönüşümleri (dq0 eksen dönüşümü) saf ortogonal matris dönüşümüdür; devre analizinde düğüm gerilimleri ve yapısal FEM çözümleri büyük lineer sistemlerdir.",
        skipWarning: "Sadece 4x4 determinant hesaplama ve mekanik Gauss yok etme (Gaussian elimination) alıştırmalarında boğulma! Lineer cebir 'satır/sütun uzayı, lineer dönüşüm, SVD ve spektral geometri' demektir.",
        milestoneProject: "Sıfırdan NumPy ile SVD tabanlı görüntü sıkıştırma + PCA boyut indirgeme + 2 katmanlı MLP'nin tam matris kalkülüsüyle (autograd kullanmadan) analitik geri yayılımını yazıp PyTorch autograd ile 1e-6 hassasiyette doğrula.",
        topics: [
          {
            id: "mt-3-1",
            title: "Vektör Uzayları, Lineer Dönüşümler, Rank & Çekirdek",
            concepts: ["Vektör Uzayı & Alt Uzay", "Lineer Bağımsızlık & Taban (Basis)", "Sütun Uzayı (Bild) & Çekirdek (Kern)", "Rank-Nullity Teoremi", "Lineer Dönüşüm Matrisi"],
            practiceGoal: "MIT 18.06SC Unit 1 ve Axler Bölüm 1–3'ten 35 hesaplama + kavramsal ispat sorusu çöz.",
            masteryCheck: "A matrisinin dört temel alt uzayını (sütun, satır, çekirdek, sol çekirdek) boyutlarıyla çizip Ax = b sisteminin ne zaman çözümü olduğunu anlatabiliyor musun?"
          },
          {
            id: "mt-3-2",
            title: "İç Çarpım, Ortogonallik, Projeksiyon & En Küçük Kareler",
            concepts: ["İç Çarpım & Normlar (L1, L2, L∞)", "Ortogonal & Ortonormal Matrisler", "Gram-Schmidt & QR Ayrıştırması", "Alt Uzaya Dik İzdüşüm", "En Küçük Kareler (Least Squares)"],
            practiceGoal: "25 ortogonal izdüşüm, QR ayrıştırma ve doğrusal regresyon normal denklemi (A^T A x = A^T b) problemi çöz.",
            masteryCheck: "Doğrusal regresyonun normal denklemini hem kalkülüsle (gradyan=0) hem de saf lineer cebirle (hata vektörü sütun uzayına diktir) türetebiliyor musun?"
          },
          {
            id: "mt-3-3",
            title: "Özdeğer/Özvektör, Spektral Teorem, Pozitif Tanımlı Matrisler, SVD & PCA",
            concepts: ["Özdeğer & Özvektör (Eigenwerte)", "Köşegenleştirme (A = SΛS⁻¹)", "Simetrik Matrisler & Spektral Teorem", "Pozitif Tanımlı Matrisler (PSD/PD)", "Tekil Değer Ayrıştırması (SVD) & PCA"],
            practiceGoal: "MIT 18.06SC Unit 3 ve 18.065'ten 30 özdeğer, pozitif tanımlılık ve düşük-rank SVD (Eckart-Young) problemi çöz.",
            masteryCheck: "Herhangi bir m×n matrisin A = UΣV^T ayrıştırmasının geometrisini (döndür → ölçekle → döndür) ve LoRA'daki düşük-rank yaklaşımını açıklayabiliyor musun?"
          },
          {
            id: "mt-3-4",
            title: "Derin Öğrenme için Matris Kalkülüsü & Geri Yayılım",
            concepts: ["Vektör-Vektör Türevi (Jacobian)", "Matris-Skaler Türevi (∂L/∂W)", "Zincir Kuralı (Vektör/Matris Boyutu)", "Softmax + Cross-Entropy Türevi", "VJP (Vector-Jacobian Product)"],
            practiceGoal: "Parr & Howard rehberindeki tüm türevleri kâğıt üzerinde çıkar; Y = XW + b, ReLU ve Softmax+CE katmanlarının ∂L/∂W, ∂L/∂X formüllerini boyut analiziyle türet.",
            masteryCheck: "Batch boyutlu bir Lineer katman (X ∈ ℝ^(B×d_in), W ∈ ℝ^(d_in×d_out)) için ∂L/∂W = X^T (∂L/∂Y) formülünü indeks notasyonu ve boyut kontrolüyle ispatlayabiliyor musun?"
          }
        ],
        primaryResources: [
          {
            title: "MIT 18.06SC — Linear Algebra",
            author: "Gilbert Strang (MIT OpenCourseWare)",
            url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/",
            format: "Ücretsiz Ders",
            level: "Üniversite 1–2. Sınıf",
            whyBest: "Dünyanın en ünlü uygulamalı lineer cebir dersi; matrisleri 'satır/sütun kombinasyonları' ve 'dört temel alt uzay' olarak görmeyi öğretir.",
            howToStudy: "34 dersin tamamını izle; her ders sonrası Recitation ve Problem Set'leri çöz. Başlamadan önce 3Blue1Brown Essence of Linear Algebra serisini izle.",
            freeStatus: "%100 Ücretsiz MIT OCW"
          },
          {
            title: "Linear Algebra Done Right (4th Edition — Open Access)",
            author: "Sheldon Axler (San Francisco State University)",
            url: "https://linear.axler.net/",
            format: "Açık Kitap/PDF",
            level: "Teorik & İspat Odaklı",
            whyBest: "Determinantlara takılmadan doğrudan vektör uzayları, lineer operatörler, iç çarpım uzayları ve SVD'yi kristal berraklığında ispatlarla öğretir (4. baskı resmi ücretsiz!).",
            howToStudy: "Strang ile sezgi ve hesaplama oturttuktan sonra Axler Bölüm 1, 2, 3, 5, 6 ve 7'deki (özellikle Bölüm 7: Spectral Theorem & SVD) seçilmiş ispat egzersizlerini çöz.",
            freeStatus: "%100 Ücretsiz Resmi Open Access PDF"
          },
          {
            title: "The Matrix Calculus You Need For Deep Learning",
            author: "Terence Parr & Jeremy Howard",
            url: "https://explained.ai/matrix-calculus/",
            format: "Açık Kitap/PDF",
            level: "Uygulamalı AI",
            whyBest: "Tek değişkenli kalkülüs ile derin öğrenme geri yayılımı arasındaki boşluğu doğrudan ve sıfır laf kalabalığıyla kapatan altın standart rehberdir.",
            howToStudy: "Baştan sona kâğıt-kalemle oku; her ara adımı kendin çıkar ve son bölümdeki tek katmanlı sinir ağı türevlerini NumPy ile doğrula.",
            freeStatus: "%100 Ücretsiz Web & arXiv"
          },
          {
            title: "MIT 18.065 — Matrix Methods in Data Analysis, Signal Processing, and Machine Learning",
            author: "Gilbert Strang (MIT OpenCourseWare)",
            url: "https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/",
            format: "Ücretsiz Ders",
            level: "İleri Lisans / Yüksek Lisans",
            whyBest: "Klasik lineer cebiri doğrudan SVD, düşük-rank yaklaşım, istatistik, derin öğrenme ve optimizasyona bağlayan köprü derstir.",
            howToStudy: "Özellikle Ders 1–12 (SVD, Eckart-Young, Norms, Pseudoinverse) ve son bölümdeki Deep Learning matris yapıları derslerini takip et.",
            freeStatus: "%100 Ücretsiz MIT OCW"
          }
        ]
      },

      {
        id: "ms-4",
        stageNum: 4,
        badge: "Seviye M4",
        title: "Olasılık Teorisi, İstatistik & Stokastik Düşünme — Stochastik",
        subtitle: "Koşullu olasılık, Bayes çıkarımı, rastgele değişkenler, temel dağılımlar, LLN/CLT, MLE/MAP ve Markov zincirleri",
        durationWeeks: 10,
        estimatedHours: 115,
        focusTags: ["ai", "muhendislik", "arastirma"],
        prerequisites: "Seviye M2 (integral & seriler) ve M3 (matrisler & çok değişkenli Gauss)",
        tauBridge: "TAÜ mühendislik bölümlerindeki 'Stochastik / Wahrscheinlichkeitsrechnung und Statistik' dersini üst düzeyde karşılar; Almanca 'Zufallsvariable', 'Erwartungswert', 'Varianz' terimlerini oturtur.",
        aiConnection: "Dil modelleri bir sonraki token üzerinde olasılık dağılımıdır (P(x_t | x_<t)); çapraz entropi kaybı Maksimum Olabilirlik (MLE), ağırlık azaltma (weight decay) ise Gauss önseli altında MAP çıkarımıdır.",
        engineeringConnection: "Elektrikli araçta sensör gürültüsü filtreleme (Kalman filtresi temeli), batarya hücre ömrü güvenilirlik analizi ve güç elektroniği termal hata olasılıkları stokastik modellerle yönetilir.",
        skipWarning: "Formül tablosundan z-skoru/t-skoru bakan ezberci işletme istatistiği kurslarından uzak dur! Olasılık, 'hikâye ispatları (story proofs), koşullandırma (conditioning) ve dağılım geometrisi' ile öğrenilir.",
        milestoneProject: "Python ile Monte Carlo simülasyonu + Bayesçi A/B testi + sıfırdan yazılmış 2. derece Markov Zinciri metin üreticisi ve Çok Değişkenli Gauss dağılımı örnekleme/MLE tahmincisi.",
        topics: [
          {
            id: "mt-4-1",
            title: "Olasılık Aksiyomları, Koşullu Olasılık & Bayes Teoremi",
            concepts: ["Kolmogorov Aksiyomları", "Koşullu Olasılık P(A|B)", "Toplam Olasılık Yasası", "Bayes Teoremi (Prior/Likelihood/Posterior)", "Bağımsızlık vs. Koşullu Bağımsızlık"],
            practiceGoal: "Harvard STAT 110 Bölüm 1–2'den 35 koşullu olasılık, Bayes ve sayma problemi çöz.",
            masteryCheck: "Koşullu bağımsızlığın marjinal bağımsızlık anlamına gelmediğini (ve tersinin de geçerli olmadığını) somut bir karşı örnekle ispatlayabiliyor musun?"
          },
          {
            id: "mt-4-2",
            title: "Rastgele Değişkenler, Beklenti, Varyans & Temel Dağılımlar",
            concepts: ["PMF / PDF / CDF", "Beklentinin Doğrusallığı (Linearity)", "LOTUS & Varyans/Kovaryans", "Bernoulli, Binom, Poisson, Üstel", "Tek & Çok Değişkenli Gauss (Normal) Dağılımı"],
            practiceGoal: "STAT 110 Bölüm 3–7'den 40 adet dağılım, beklenti doğrusallığı (indicator random variables) ve ortak dağılım sorusu çöz.",
            masteryCheck: "Beklentinin doğrusallığının (E[X+Y] = E[X] + E[Y]) neden X ve Y bağımsız olmasa bile geçerli olduğunu açıklayıp kovaryans matrisinin neden pozitif yarı tanımlı olduğunu gösterebiliyor musun?"
          },
          {
            id: "mt-4-3",
            title: "Büyük Sayılar Yasası (LLN), Merkezi Limit Teoremi (CLT) & Eşitsizlikler",
            concepts: ["Markov & Chebyshev Eşitsizlikleri", "Jensen Eşitsizliği", "Zayıf/Güçlü Büyük Sayılar Yasası", "Merkezi Limit Teoremi (CLT)", "Moment Üreten Fonksiyonlar (MGF)"],
            practiceGoal: "Markov, Chebyshev ve Jensen eşitsizliklerini kâğıt üzerinde ispatla; Python'da ağır kuyruklu ve normal dağılımlar için CLT yakınsama hızını simüle et.",
            masteryCheck: "Jensen eşitsizliğini (E[φ(X)] ≥ φ(E[X])) kullanarak KL-Divergence'ın her zaman ≥ 0 olduğunu (Gibbs eşitsizliği) 4 satırda ispatlayabiliyor musun?"
          },
          {
            id: "mt-4-4",
            title: "İstatistiksel Çıkarım: MLE, MAP & Markov Zincirleri",
            concepts: ["Maksimum Olabilirlik (MLE)", "Maksimum A Posteriori (MAP)", "Bias-Variance Ayrıştırması", "Markov Özelliği & Geçiş Matrisi", "Durağan Dağılım (Stationary Distribution) & MCMC Sezgisi"],
            practiceGoal: "Gauss, Bernoulli ve Poisson için MLE formüllerini türet; 20 adet MAP ve Markov zinciri durağan dağılım sorusu çöz.",
            masteryCheck: "Doğrusal regresyonda L2 düzenlileştirmenin (Ridge / Weight Decay) Gauss önseli altında MAP tahminine denk olduğunu cebirsel olarak gösterebiliyor musun?"
          }
        ],
        primaryResources: [
          {
            title: "Harvard STAT 110 — Introduction to Probability",
            author: "Joe Blitzstein (Harvard University)",
            url: "https://stat110.hsites.harvard.edu/",
            format: "Ücretsiz Ders",
            level: "Üniversite Temel → İleri",
            whyBest: "Olasılık sezgisi kazandırmada tartışmasız dünya 1 numarasıdır; 'story proofs' ve koşullandırma sanatı sayesinde olasılığı ezber olmaktan çıkarır.",
            howToStudy: "34 ders videosunu izle, her hafta ilgili stratejik pratik problemlerini çöz (çözüm kılavuzu sitede mevcut).",
            freeStatus: "%100 Ücretsiz Ders, Videolar & Notlar"
          },
          {
            title: "MIT 6.041SC — Probabilistic Systems Analysis and Applied Probability",
            author: "John Tsitsiklis (MIT OpenCourseWare)",
            url: "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/",
            format: "Ücretsiz Ders",
            level: "Mühendislik & AI",
            whyBest: "Elektrik mühendisliği ve bilgisayar bilimi bakış açısıyla olasılık, Bayes çıkarımı, Poisson süreçleri ve Markov zincirlerini derinlemesine işler.",
            howToStudy: "STAT 110 ile paralel olarak özellikle Unit 3 (Bayes Inference) ve Unit 4 (Limit Theorems & Markov Chains) problem setlerini çöz.",
            freeStatus: "%100 Ücretsiz MIT OCW"
          },
          {
            title: "Seeing Theory — A Visual Introduction to Probability and Statistics",
            author: "Daniel Kunin et al. (Brown University)",
            url: "https://seeing-theory.brown.edu/",
            format: "İnteraktif",
            level: "Görsel Sezgi",
            whyBest: "Bayes çıkarımı, CLT, dağılımlar ve Markov zincirlerini tarayıcıda canlı simülasyonlarla dokunarak kavratır.",
            howToStudy: "Her yeni alt konuya başlamadan önce ilgili interaktif bölümü 10 dakika kurcala.",
            freeStatus: "%100 Ücretsiz Web"
          },
          {
            title: "Mathematics for Machine Learning (Chapter 6: Probability & Distributions)",
            author: "Marc Peter Deisenroth, A. Aldo Faisal & Cheng Soon Ong",
            url: "https://mml-book.github.io/",
            format: "Açık Kitap/PDF",
            level: "ML Köprüsü",
            whyBest: "Çok değişkenli Gauss, koşullu Gauss ve MLE/MAP matematiğini doğrudan makine öğrenmesi notasyonuyla özetler.",
            howToStudy: "Chapter 6 ve Chapter 8'i referans olarak oku; tüm çok değişkenli Gauss türetmelerini elinle tekrar et.",
            freeStatus: "%100 Ücretsiz Resmi PDF"
          }
        ]
      },

      {
        id: "ms-5",
        stageNum: 5,
        badge: "Seviye M5",
        title: "Diferansiyel Denklemler & Fourier / Sinyal Analizi",
        subtitle: "1. ve 2. mertebe ODE'ler, doğrusal sistemler, Laplace & Fourier dönüşümleri, kararlılık ve PDE / Flow-Diffusion / kontrol köprüsü",
        durationWeeks: 9,
        estimatedHours: 100,
        focusTags: ["muhendislik", "ai"],
        prerequisites: "Seviye M2 (kalkülüs) ve M3 (özdeğer/özvektör, matris üsteli)",
        tauBridge: "TAÜ Elektrik-Elektronik ve Mekatronik mühendisliğindeki 'Gewöhnliche Differentialgleichungen', 'Systemtheorie' ve 'Signale und Systeme' derslerinin doğrudan temelidir.",
        aiConnection: "Neural ODE'ler, State Space Modelleri (S4 / Mamba), Flow Matching, Diffusion (Fokker-Planck PDE) ve spektral/Fourier tabanlı pozisyon & operatör ağları (FNO) doğrudan bu matematiği kullanır.",
        engineeringConnection: "TGU Racing Formula Student inverter PWM harmonik analizi (FFT), PMSM motor stator-rotor akım dinamiği (d-q ODE'leri), PID / alan yönlendirmeli kontrol (FOC) kararlılığı ve LC filtre tasarımı tamamen ODE + Laplace + Fourier işidir.",
        skipWarning: "Onlarca nadir 1. mertebe analitik çözüm hilesini (Bernoulli, Riccati vb.) ezberleme! Mühendislikte ve AI'da kritik olan: doğrusal sistemler, matris üsteli e^(At), özdeğerlerle kararlılık analizi, Laplace/Fourier dönüşümü ve sayısal çözücüler (RK4).",
        milestoneProject: "Python ile (1) bir RLC/DC motor sisteminin ODE modelini RK4 ile simüle et + PID kontrolcü ekle, (2) PWM inverter çıkış dalgasının FFT harmonik spektrumunu çıkarıp düşük geçiren filtre etkisini ölç.",
        topics: [
          {
            id: "mt-5-1",
            title: "1. ve 2. Mertebe ODE'ler & Fiziksel Modelleme",
            concepts: ["Ayrılabilir & Doğrusal 1. Mertebe ODE", "Sabit Katsayılı 2. Mertebe ODE", "Karakteristik Denklem & Sönümleme", "Rezonans & Zorlanmış Salınım", "Sayısal Çözüm: Euler vs. RK4"],
            practiceGoal: "MIT 18.03SC Unit 1–2'den 35 ODE ve RLC/yay-kütle-sönümleyici modelleme sorusu çöz.",
            masteryCheck: "Bir 2. mertebe RLC devresinin aşırı sönümlü, kritik sönümlü ve az sönümlü rejimlerini karakteristik köklerin reel/sanal kısımlarından anında okuyabiliyor musun?"
          },
          {
            id: "mt-5-2",
            title: "Doğrusal ODE Sistemleri, Matris Üsteli & Kararlılık",
            concepts: ["Durum Uzayı (State-Space: x' = Ax + Bu)", "Matris Üsteli e^(At)", "Faz Portreleri (Phase Portraits)", "Özdeğerlerin Reel Kısmı & Kararlılık", "Doğrusal Olmayan Sistemlerde Doğrusallaştırma"],
            practiceGoal: "25 adet 2x2 ve 3x3 doğrusal sistem çözümü, faz portresi çizimi ve denge noktası kararlılık analizi yap.",
            masteryCheck: "x' = Ax sisteminin tüm çözümlerinin t → ∞ iken sıfıra gitmesi için A'nın özdeğerlerinin hangi yarı düzlemde olması gerektiğini ve bunun Mamba/SSM kararlılığıyla bağını açıklayabiliyor musun?"
          },
          {
            id: "mt-5-3",
            title: "Laplace Dönüşümü, Transfer Fonksiyonları & Kontrol Köprüsü",
            concepts: ["Laplace Dönüşümü L{f(t)}", "Konvolüsyon Teoremi", "Transfer Fonksiyonu H(s)", "Kutup-Sıfır (Pole-Zero) Haritası", "Bode Diyagramı & PID Kontrol Sezgisi"],
            practiceGoal: "MIT 18.03SC Unit 3'ten 30 Laplace dönüşümü, dürtü yanıtı (Dirac delta) ve transfer fonksiyonu sorusu çöz.",
            masteryCheck: "Zaman domenindeki bir diferansiyel denklemin ve konvolüsyonun Laplace domeninde neden basit cebirsel çarpıma dönüştüğünü ispatlayabiliyor musun?"
          },
          {
            id: "mt-5-4",
            title: "Fourier Serileri, Fourier Dönüşümü, FFT & PDE Girişi",
            concepts: ["Ortogonal Fonksiyonlar & Fourier Serisi", "Sürekli & Ayrık Fourier Dönüşümü (DFT/FFT)", "Parseval Teoremi & Güç Spektrumu", "Nyquist-Shannon Örnekleme Teoremi", "Isı & Dalga PDE'leri (Değişkenlere Ayırma)"],
            practiceGoal: "Kare ve üçgen dalganın Fourier serisini elinle hesapla; 20 Fourier/PDE alıştırması çöz ve Python'da FFT ile gürültülü sinyal temizle.",
            masteryCheck: "Fourier dönüşümünü sonsuz boyutlu bir iç çarpım uzayında ortonormal tabana izdüşüm (projeksiyon) olarak açıklayabiliyor musun?"
          }
        ],
        primaryResources: [
          {
            title: "MIT 18.03SC — Differential Equations",
            author: "Arthur Mattuck & Haynes Miller (MIT OpenCourseWare)",
            url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/",
            format: "Ücretsiz Ders",
            level: "Üniversite 2. Sınıf",
            whyBest: "ODE, kompleks üstel yöntem, Fourier serileri, Laplace dönüşümü ve doğrusal sistemleri mühendislik sezgisiyle en temiz anlatan açık derstir.",
            howToStudy: "Unit 1–4'ün tamamını izle; özellikle Laplace, Fourier ve Systems (x' = Ax) ünitelerindeki problem setlerini çöz.",
            freeStatus: "%100 Ücretsiz MIT OCW"
          },
          {
            title: "Data-Driven Science and Engineering (Fourier, Dynamical Systems & Control)",
            author: "Steve Brunton & J. Nathan Kutz (University of Washington)",
            url: "https://databookuw.com/",
            format: "Video + Not",
            level: "Uygulamalı Mühendislik & AI",
            whyBest: "Fourier/FFT, kontrol teorisi, dinamik sistemler ve makine öğrenmesini Python kodları ve efsanevi YouTube dersleriyle tek çatı altında birleştirir.",
            howToStudy: "Chapter 2 (Fourier and Wavelet Transforms) ve Chapter 8 (Linear Control Theory) ders videolarını izleyip Python defterlerini çalıştır.",
            freeStatus: "%100 Ücretsiz Ders Videoları, Kod & Açık Bölümler"
          },
          {
            title: "An Interactive Introduction to Fourier Transforms",
            author: "Jez Swanson",
            url: "https://www.jezzamon.com/fourier/",
            format: "İnteraktif",
            level: "Görsel Sezgi",
            whyBest: "Fourier dönüşümünün frekans bileşenlerini, epicycle çizimlerini ve görüntü/ses sıkıştırmayı tarayıcıda canlı olarak kavratır.",
            howToStudy: "Fourier konusuna başlamadan önce 20 dakika ayırarak tüm interaktif araçları dene.",
            freeStatus: "%100 Ücretsiz Web"
          }
        ]
      },

      {
        id: "ms-6",
        stageNum: 6,
        badge: "Seviye M6",
        title: "Bilgi Teorisi & Konveks / Sayısal Optimizasyon",
        subtitle: "Shannon entropisi, Cross-Entropy, KL-Divergence, konveks optimizasyon, KKT koşulları, GD/Momentum/AdamW ve sayısal kararlılık (FP32/BF16)",
        durationWeeks: 10,
        estimatedHours: 115,
        focusTags: ["ai", "muhendislik", "arastirma"],
        prerequisites: "Seviye M2, M3 ve M4",
        tauBridge: "TAÜ lisansüstü ve ileri lisans 'Optimierung', 'Informationstheorie' ve 'Numerische Mathematik' derslerinin özünü oluşturur.",
        aiConnection: "LLM eğitimindeki tüm kayıp fonksiyonları (Cross-Entropy, KL cezası), tüm optimize ediciler (SGD, Momentum, AdamW, Muon) ve BF16/FP8 karma hassasiyet (mixed precision) eğitimindeki overflow/underflow çözümleri doğrudan bu aşamadır.",
        engineeringConnection: "Batarya şarj/deşarj optimal enerji yönetimi, elektrikli araç tork dağıtımı (torque vectoring) konveks optimizasyon problemidir; gömülü mikrodenetleyicilerde sabit/kayan nokta sayısal kararlılığı hayati önem taşır.",
        skipWarning: "Derin öğrenme 'konveks değil' diye konveks optimizasyonu küçümseme! Modern non-convex optimizasyonun tüm araçları (L-smoothness, momentum, ikilik, KKT, adım boyu analizi) konveks analizden doğar.",
        milestoneProject: "Python/NumPy ile (1) Rosenbrock ve kötü koşullu kuadratik yüzeylerde GD, Momentum, Nesterov ve AdamW'yi sıfırdan yazıp karşılaştır, (2) Naif Softmax ile sayısal kararlı Log-Sum-Exp Softmax'ın FP16/BF16 altında taşma farkını kanıtla.",
        topics: [
          {
            id: "mt-6-1",
            title: "Shannon Entropisi, Cross-Entropy, KL-Divergence & Karşılıklı Bilgi",
            concepts: ["Shannon Entropisi H(P)", "Cross-Entropy H(P, Q)", "KL-Divergence D_KL(P || Q)", "Karşılıklı Bilgi I(X; Y)", "Veri İşleme Eşitsizliği (DPI)"],
            practiceGoal: "MacKay Bölüm 1–2'den 25 bilgi teorisi alıştırması çöz; H(P,Q) = H(P) + D_KL(P||Q) eşitliğini ve KL'nin neden asimetrik olduğunu ispatla.",
            masteryCheck: "Forward KL (mode-covering) ile Reverse KL (mode-seeking) arasındaki farkı ve bunun RLHF / distilasyon kayıp seçimindeki etkisini açıklayabiliyor musun?"
          },
          {
            id: "mt-6-2",
            title: "Konveks Kümeler, Konveks Fonksiyonlar, İkilik & KKT Koşulları",
            concepts: ["Konveks Küme & Epigraf", "1. ve 2. Mertebe Konvekslik (∇²f ⪰ 0)", "Lagrange İkili Fonksiyonu", "Slater Koşulu & Güçlü İkilik", "KKT Optimallik Koşulları"],
            practiceGoal: "Boyd & Vandenberghe Bölüm 2–5'ten 30 konvekslik kanıtı ve KKT optimizasyon problemi çöz.",
            masteryCheck: "SVM'in ikili (dual) problemini Lagrange çarpanları ve KKT koşulları kullanarak sıfırdan türetebiliyor musun?"
          },
          {
            id: "mt-6-3",
            title: "Gradyan İnişi, Momentum, AdamW & Yakınsama Analizi",
            concepts: ["L-Smoothness & μ-Strong Convexity", "Adım Boyu Sınırı (η < 2/L)", "Polyak & Nesterov Momentum", "Adaptif Yöntemler: RMSProp & AdamW", "Koşul Sayısı κ = L/μ & Yakınsama Hızı"],
            practiceGoal: "L-smooth bir fonksiyon için GD'nin her adımda f(x_{t+1}) ≤ f(x_t) - (1/2L)||∇f||² düşüş sağladığını ispatla; 15 optimizasyon egzersizi çöz.",
            masteryCheck: "Kötü koşullu (yüksek κ) bir vadide standart GD'nin neden zikzak çizdiğini ve Momentum / AdamW'nin bunu nasıl çözdüğünü Hessian özdeğerleriyle açıklayabiliyor musun?"
          },
          {
            id: "mt-6-4",
            title: "Sayısal Kararlılık, Koşul Sayısı & Floating-Point (FP32/BF16/FP8)",
            concepts: ["IEEE 754 Mantissa & Exponent", "FP32 vs. FP16 vs. BF16 Dinamik Aralık", "Felaket İptali (Catastrophic Cancellation)", "Matris Koşul Sayısı κ(A)", "Log-Sum-Exp & Online Softmax Hilesi"],
            practiceGoal: "15 sayısal analiz egzersizi çöz; Python'da BF16/FP16 altında gradyan kaybolması ve Log-Sum-Exp kararlılığını test eden deneyler yaz.",
            masteryCheck: "BF16'nın neden FP16 ile aynı 16 bit boyutunda olmasına rağmen LLM eğitiminde loss scaling gerektirmeden çok daha kararlı çalıştığını bit dağılımıyla (8 exponent vs 5 exponent) açıklayabiliyor musun?"
          }
        ],
        primaryResources: [
          {
            title: "Convex Optimization (Kitap + Stanford EE364A Materyalleri)",
            author: "Stephen Boyd & Lieven Vandenberghe (Stanford University)",
            url: "https://web.stanford.edu/~boyd/cvxbook/",
            format: "Açık Kitap/PDF",
            level: "İleri Lisans / Lisansüstü",
            whyBest: "Optimizasyon alanının kutsal kitabıdır; yazarlar tarafından tam PDF, slaytlar ve çözüm kılavuzuyla ücretsiz sunulur.",
            howToStudy: "Bölüm 2 (Convex Sets), Bölüm 3 (Convex Functions), Bölüm 4 (Convex Problems), Bölüm 5 (Duality/KKT) ve Bölüm 9 (Unconstrained Minimization) kısımlarına odaklan.",
            freeStatus: "%100 Ücretsiz Resmi PDF"
          },
          {
            title: "Information Theory, Inference, and Learning Algorithms",
            author: "David J. C. MacKay (University of Cambridge)",
            url: "https://www.inference.org.uk/mackay/itila/",
            format: "Açık Kitap/PDF",
            level: "Üniversite / Araştırma",
            whyBest: "Bilgi teorisini, Bayesçi çıkarımı ve sinir ağlarını tek bir birleşik çerçevede, benzersiz bir fizikçi-mühendis berraklığıyla öğretir.",
            howToStudy: "Part I (Data Compression & Entropy — Bölüm 1–6) ve Part IV (Probabilities & Inference) seçilmiş bölümlerini oku, egzersizleri çöz.",
            freeStatus: "%100 Ücretsiz Resmi PDF"
          },
          {
            title: "Visual Information Theory",
            author: "Christopher Olah",
            url: "https://colah.github.io/posts/2015-09-Visual-Information/",
            format: "İnteraktif",
            level: "Görsel Sezgi",
            whyBest: "Entropi, Cross-Entropy, KL-Divergence ve kodlama uzunluğu arasındaki ilişkiyi 20 dakikada kalıcı görsel sezgiye dönüştürür.",
            howToStudy: "MacKay'e başlamadan önce dikkatlice oku ve her kod uzunluğu diyagramını kendi örneğinle yeniden çiz.",
            freeStatus: "%100 Ücretsiz Web"
          }
        ]
      },

      {
        id: "ms-7",
        stageNum: 7,
        badge: "Seviye M7",
        title: "Gerçek Analiz & Ölçü Teorisi Sezgisi",
        subtitle: "Diziler, metrik uzaylar, kompaktlık, düzgün yakınsama, Banach/Hilbert uzayları, Lebesgue integrali ve konsantrasyon eşitsizlikleri (Hoeffding/Bernstein)",
        durationWeeks: 10,
        estimatedHours: 120,
        focusTags: ["arastirma", "ai"],
        prerequisites: "Seviye M1, M2, M3 ve M4",
        tauBridge: "Alman üniversite matematiğinin zirve temeli olan 'Analysis I–III' ve 'Maß- und Integrationstheorie' ile doğrudan örtüşür; yüksek lisans/doktora makalelerini okuma eşiğidir.",
        aiConnection: "Evrensel Yaklaşım Teoremi (Universal Approximation), çekirdek yöntemleri (RKHS / Hilbert uzayları), istatistiksel öğrenme teorisindeki genelleme sınırları (Hoeffding/Bernstein/Rademacher) ve sürekli olasılık/SDE teorisi bu temele dayanır.",
        engineeringConnection: "Sinyal işlemede L² Hilbert uzayı (Fourier dönüşümünün gerçek evi), sonlu elemanlar analizinde Sobolev uzayları ve gürbüz (robust) kontrol teorisi fonksiyonel analizle kurulur.",
        skipWarning: "Tüm 500 sayfalık pür ölçü teorisi patolojilerine (Vitali kümeleri vb.) takılıp 6 ay kaybetme! Hedef: metrik uzaylar, kompaktlık, düzgün yakınsama, Hilbert/L^p uzayları ve yüksek boyutlu olasılık konsantrasyon eşitsizliklerinde sağlam ustalık.",
        milestoneProject: "Python'da Hoeffding, Bernstein ve yüksek boyutlu birim kürede konsantrasyon (measure concentration — rastgele iki yüksek boyutlu vektörün neredeyse dik olması) fenomenlerini hem teorik ispatla hem Monte Carlo deneyleriyle doğrulayan araştırma raporu.",
        topics: [
          {
            id: "mt-7-1",
            title: "Reel Sayıların Tamlığı, Cauchy Dizileri, Metrik Uzaylar & Kompaktlık",
            concepts: ["Supremum / Infimum Aksiyomu", "Cauchy Dizileri & Tamlık (Completeness)", "Açık/Kapalı Kümeler & Metrik Uzaylar", "Bolzano-Weierstrass & Heine-Borel", "Kompaktlık & Sürekli Fonksiyonlar"],
            practiceGoal: "Jiří Lebl Basic Analysis I Bölüm 1–3 ve MIT 18.100A'dan 30 tam ispat egzersizi yaz.",
            masteryCheck: "Kompakt bir küme üzerindeki sürekli bir fonksiyonun neden mutlaka maksimum ve minimum değerine ulaştığını (Weierstrass Teoremi) ve bunun optimizasyon varlığı için önemini ispatlayabiliyor musun?"
          },
          {
            id: "mt-7-2",
            title: "Noktasal vs. Düzgün Yakınsama & Yaklaşım Teoremleri",
            concepts: ["Noktasal Yakınsama", "Düzgün Yakınsama (Uniform Convergence)", "Limit-İntegral Değişimi", "Weierstrass M-Testi", "Stone-Weierstrass & Evrensel Yaklaşım Sezgisi"],
            practiceGoal: "20 adet fonksiyon dizisi yakınsama testi ve limit-integral değişimi karşı örneği çöz.",
            masteryCheck: "Noktasal yakınsayan ama düzgün yakınsamayan bir fonksiyon dizisi örneği verip, neden sinir ağlarının Evrensel Yaklaşım Teoreminin 'kompakt kümede düzgün yaklaşım' ifade ettiğini açıklayabiliyor musun?"
          },
          {
            id: "mt-7-3",
            title: "Normlu Uzaylar, Banach/Hilbert Uzayları & L^p Uzayları",
            concepts: ["Norm & Banach Uzayı", "İç Çarpım & Hilbert Uzayı", "Cauchy-Schwarz & Minkowski Eşitsizlikleri", "L^1, L^2, L^∞ Uzayları", "Riesz Temsil Teoremi & RKHS Sezgisi"],
            practiceGoal: "Axler Measure & Real Analysis Bölüm 6–8'den 20 norm, L^p ve Hilbert uzayı egzersizi çöz.",
            masteryCheck: "L^2 fonksiyon uzayında Fourier katsayılarının neden en iyi sonlu boyutlu yaklaşımı verdiğini Hilbert uzayı dik izdüşüm teoremiyle açıklayabiliyor musun?"
          },
          {
            id: "mt-7-4",
            title: "Ölçü Teorisi Sezgisi & Yüksek Boyutlu Konsantrasyon Eşitsizlikleri",
            concepts: ["σ-Cebir & Olasılık Ölçüsü (Ω, F, P)", "Lebesgue İntegrali & Baskın Yakınsama", "Alt-Gauss (Sub-Gaussian) Değişkenler", "Hoeffding & Bernstein Eşitsizlikleri", "Yüksek Boyutlu Geometri (Johnson-Lindenstrauss)"],
            practiceGoal: "Vershynin HDP Bölüm 2'den Hoeffding/Chernoff/Bernstein eşitsizliklerini çıkar ve 15 yüksek boyutlu olasılık problemi çöz.",
            masteryCheck: "Yüksek boyutlu bir uzayda (ör. d = 4096 LLM embedding uzayı) rastgele seçilen iki vektörün neden neredeyse kesinlikle birbirine dik olduğunu konsantrasyon eşitsizliğiyle açıklayabiliyor musun?"
          }
        ],
        primaryResources: [
          {
            title: "Basic Analysis I & II — Introduction to Real Analysis",
            author: "Jiří Lebl (Oklahoma State University)",
            url: "https://www.jirka.org/ra/",
            format: "Açık Kitap/PDF",
            level: "Üniversite İleri Lisans",
            whyBest: "Rudin kadar kuru olmadan tam matematiksel titizlik sunar; açık kaynaklı, modern ve kendi kendine çalışmaya son derece uygundur.",
            howToStudy: "Volume I'de Bölüm 1–3 (Real Numbers, Sequences, Continuous Functions) ve Bölüm 6'yı (Sequences of Functions) ispatlarıyla çöz.",
            freeStatus: "%100 Ücretsiz Açık PDF & LaTeX"
          },
          {
            title: "MIT 18.100A — Real Analysis",
            author: "Casey Rodriguez (MIT OpenCourseWare)",
            url: "https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/",
            format: "Ücretsiz Ders",
            level: "Üniversite İleri Lisans",
            whyBest: "Tam ders notları ve çözümlü ödev setleriyle Lebl kitabının mükemmel eşlikçisidir.",
            howToStudy: "Haftalık ödev setlerinden (Problem Sets) en az 8'ini çözümlere bakmadan kâğıt üzerinde tamamla.",
            freeStatus: "%100 Ücretsiz MIT OCW"
          },
          {
            title: "Measure, Integration & Real Analysis (Open Access)",
            author: "Sheldon Axler (Springer GTM)",
            url: "https://measure.axler.net/",
            format: "Açık Kitap/PDF",
            level: "Lisansüstü Giriş",
            whyBest: "Axler'ın efsanevi açıklığıyla Lebesgue ölçüsü, L^p uzayları, Banach/Hilbert uzayları ve ölçü-teorik olasılığı ücretsiz sunar.",
            howToStudy: "Bölüm 1–3 (Lebesgue Measure & Integration), Bölüm 7 (L^p Spaces) ve Bölüm 8 (Hilbert Spaces) kısımlarını seçici ve hedef odaklı oku.",
            freeStatus: "%100 Ücretsiz Resmi Springer Open Access PDF"
          },
          {
            title: "High-Dimensional Probability: An Introduction with Applications in Data Science (2nd Ed.)",
            author: "Roman Vershynin (UC Irvine)",
            url: "https://www.math.uci.edu/~rvershyn/papers/HDP-book/HDP-2.pdf",
            format: "Açık Kitap/PDF",
            level: "AI Araştırma",
            whyBest: "Modern makine öğrenmesi teorisinin dili olan konsantrasyon eşitsizlikleri, rastgele matrisler ve yüksek boyutlu geometriyi doğrudan veri bilimine bağlar.",
            howToStudy: "Bölüm 2 (Concentration of Sums), Bölüm 3 (Random Vectors in High Dimensions) ve Bölüm 4 (Random Matrices) bölümlerini derinlemesine çalış.",
            freeStatus: "%100 Ücretsiz Yazar Resmi PDF"
          }
        ]
      },

      {
        id: "ms-8",
        stageNum: 8,
        badge: "Seviye M8",
        title: "Araştırma Düzeyi AI Matematiği",
        subtitle: "SDE & Diffusion/Flow Matching, MDP/Bellman/Policy Gradient/GRPO, Rastgele Matrisler & Ölçekleme/μP, Bilgi Geometrisi ve Variational Inference",
        durationWeeks: 12,
        estimatedHours: 140,
        focusTags: ["arastirma", "ai"],
        prerequisites: "Seviye M3, M4, M5, M6 ve M7",
        tauBridge: "Lisansüstü (Master/PhD) seminerleri, NeurIPS / ICML / ICLR makale okuma grupları ve TÜBİTAK 2209-A / uluslararası araştırma stajları düzeyidir.",
        aiConnection: "Sıfırdan yeni mimari, yeni akıl yürütme algoritması (RLVR/GRPO), yeni üretici model (Diffusion/Flow Matching) veya ölçeklenebilir hiperparametre aktarımı (μP) tasarlayan araştırmacıların doğrudan çalıştığı sınırdır.",
        engineeringConnection: "Otonom araç hareket planlamada Diffusion Policy, gerçek zamanlı kontrol optimizasyonunda Reinforcement Learning ve donanım-duyarlı model ölçeklemesi bu matematikle birleşir.",
        skipWarning: "M0–M6 temelleri oturmadan doğrudan arXiv makalesi okuyup formül ezberlemeye çalışma! Bu aşamada her teoremi mutlaka küçük bir PyTorch deneyiyle (ör. 2B oyuncak dağılımda Flow Matching veya küçük MLP'de μP koordinat kontrolü) test et.",
        milestoneProject: "Sıfırdan PyTorch ile iki mini araştırma replikasyonu: (1) 2B 'Swiss Roll' dağılımı üzerinde Flow Matching + Score-Based SDE örnekleyici, (2) Küçük bir Transformer/MLP üzerinde GRPO politika gradyanı ve μP genişlik ölçekleme (width scaling) doğrulaması.",
        topics: [
          {
            id: "mt-8-1",
            title: "Stokastik Diferansiyel Denklemler (SDE), Score Matching & Flow Matching",
            concepts: ["Brownian Hareketi & Itô SDE", "Fokker-Planck Denklemi", "Stein Score ∇_x log p(x)", "Denoising Score Matching & DDPM", "Conditional Flow Matching & Probability Flow ODE"],
            practiceGoal: "MIT 6.S184 notlarındaki temel SDE/ODE eşdeğerliklerini türet; PyTorch'ta 2B veri üzerinde sıfırdan Flow Matching ve DDPM eğit.",
            masteryCheck: "İleri gürültü ekleyen SDE'nin zaman-tersi (reverse-time) SDE'sinde neden yalnızca skor fonksiyonu ∇_x log p_t(x)'in yeterli olduğunu açıklayabiliyor musun?"
          },
          {
            id: "mt-8-2",
            title: "MDP, Bellman Denklemleri, Policy Gradient, PPO & GRPO Matematiği",
            concepts: ["Markov Karar Süreçleri (MDP)", "Bellman Beklenti & Optimallik", "REINFORCE & Log-Derivative Hilesi", "GAE, Trust Region & PPO Clipped Surrogate", "GRPO (Group Relative Policy Optimization) & KL Cezası"],
            practiceGoal: "Policy Gradient teoremini sıfırdan ispatla; PPO ve GRPO amaç fonksiyonlarını karşılaştırmalı olarak türetip oyuncak ortamda kodla.",
            masteryCheck: "GRPO'nun neden ayrı bir Critic (değer) ağına ihtiyaç duymadan grup içi normalize avantaj (advantage) ile LLM akıl yürütme eğitiminde bellek tasarrufu sağladığını matematiksel olarak gösterebiliyor musun?"
          },
          {
            id: "mt-8-3",
            title: "Rastgele Matris Teorisi, Ölçekleme Yasaları & μP (Maximal Update)",
            concepts: ["Marchenko-Pastur Yasası & Spektral Kenar", "Sinyal Yayılımı & Xavier/Kaiming Başlatma", "Neural Tangent Kernel (NTK) vs. Feature Learning", "Maximal Update Parametrization (μP)", "Chinchilla Güç Yasası & Hesaplama-Optimal Sınır"],
            practiceGoal: "Rastgele matrislerin tekil değer spektrumunu Python'da doğrula; standart parametrizasyon (SP) ile μP arasında genişlik arttıkça aktivasyon ölçeğini kıyaslayan deney yap.",
            masteryCheck: "Ağ genişliği N büyüdüğünde standart parametrizasyonda optimal öğrenme oranının neden kaydığını ve μP'nin katman ölçeklemesiyle bunu nasıl sabit tuttuğunu açıklayabiliyor musun?"
          },
          {
            id: "mt-8-4",
            title: "Bilgi Geometrisi, Fisher Bilgi Matrisi & Variational Inference (ELBO)",
            concepts: ["Evidence Lower Bound (ELBO)", "Reparametrization Trick (VAE)", "Fisher Bilgi Matrisi F(θ)", "Doğal Gradyan (Natural Gradient)", "K-FAC / Shampoo İkinci Mertebe Yaklaşımları"],
            practiceGoal: "ELBO eşitsizliğini Jensen üzerinden 2 farklı yolla türet; 10 adet Fisher bilgisi ve doğal gradyan alıştırması çöz.",
            masteryCheck: "Standart gradyan inişinin parametre uzayında Öklid adımı attığını, Doğal Gradyanın ise dağılım uzayında KL-Divergence metriğine göre (F⁻¹ ∇L) en dik adımı attığını gösterebiliyor musun?"
          }
        ],
        primaryResources: [
          {
            title: "Probabilistic Machine Learning: Book 1 & Book 2 (Advanced Topics)",
            author: "Kevin P. Murphy (Google DeepMind)",
            url: "https://probml.github.io/book2",
            format: "Açık Kitap/PDF",
            level: "Araştırma Ansiklopedisi",
            whyBest: "Variational Inference, MCMC, derin üretici modeller, bilgi geometrisi ve RL'nin en güncel, kapsamlı ve yazar onaylı ücretsiz referans kaynağıdır.",
            howToStudy: "Baştan sona roman gibi okuma! Referans ansiklopedisi gibi kullan: Book 2'de Variational Inference, Diffusion/Flow ve RL bölümlerini doğrudan ilgili konularla paralel çalış.",
            freeStatus: "%100 Ücretsiz Resmi Taslak PDF (CC BY-NC-ND)"
          },
          {
            title: "MIT 6.S184 — Introduction to Flow Matching and Diffusion Models",
            author: "Peter Holderrieth & Ezra Erives (MIT CSAIL)",
            url: "https://diffusion.csail.mit.edu/",
            format: "Ücretsiz Ders",
            level: "Araştırma / Lisansüstü",
            whyBest: "ODE, SDE, Fokker-Planck, Score Matching ve Flow Matching matematiğini en güncel 2025/2026 araştırma standardında sıfırdan kod laboratuvarlarıyla öğretir.",
            howToStudy: "Ders notlarını (Lecture Notes PDF) sırayla oku ve her bölümün PyTorch Lab ödevini Colab'da tamamla.",
            freeStatus: "%100 Ücretsiz MIT CSAIL Ders & Notlar"
          },
          {
            title: "Generative Modeling by Estimating Gradients of the Data Distribution",
            author: "Yang Song (Stanford / OpenAI)",
            url: "https://yang-song.net/blog/2021/score/",
            format: "Video + Not",
            level: "Araştırma",
            whyBest: "Diffusion modellerinin SDE birleştirilmesini bizzat mucidinden, berrak diyagramlar ve doğrudan denklemlerle anlatır.",
            howToStudy: "MIT 6.S184'e başlamadan önce bir oturuşta oku ve tüm skor/SDE denklemlerini not defterine çıkar.",
            freeStatus: "%100 Ücretsiz Web"
          },
          {
            title: "Reinforcement Learning: An Introduction (2nd Edition)",
            author: "Richard S. Sutton & Andrew G. Barto",
            url: "https://incompleteideas.net/book/the-book-2nd.html",
            format: "Açık Kitap/PDF",
            level: "Temel → Araştırma",
            whyBest: "Pekiştirmeli öğrenmenin ve MDP/Bellman/Policy Gradient matematiğinin tartışmasız kurucu klasiğidir.",
            howToStudy: "Bölüm 3 (MDPs), Bölüm 4 (Dynamic Programming), Bölüm 6 (TD Learning) ve Bölüm 13 (Policy Gradient Methods) üzerine yoğunlaş.",
            freeStatus: "%100 Ücretsiz Yazar Resmi PDF"
          }
        ]
      }
    ],

    antiGarbageRules: [
      {
        id: "ag-1",
        title: "Hafta Sonu 'AI için Matematik' Tuzağına Düşme",
        trap: "'4 saatte tüm AI matematiği' veya '1 haftada Lineer Cebir' başlıklı popüler kurslar sadece terim isimlerini öğretir; ilk gerçek problemde veya TAÜ sınavında çökersin.",
        rule: "Her çekirdek alan (Kalkülüs, Lineer Cebir, Olasılık) için YALNIZCA 1 üniversite dersi (MIT/Harvard) + 1 altın standart açık kitap seç ve bitirmeden başkasına geçme.",
        example: "10 farklı YouTube oynatma listesi gezmek yerine: MIT 18.06SC + Sheldon Axler (LADR) ikilisine kilitlen."
      },
      {
        id: "ag-2",
        title: "Pasif Video İzleme İllüzyonunu Kır",
        trap: "Hocayı izlerken 'çok mantıklı, anladım' hissi tamamen bir bilişsel yanılsamadır (illusion of competence). Kalem oynatmadan matematik öğrenilmez.",
        rule: "Çalışma sürenin en fazla %30'u video/okuma, en az %55'i çözüme bakmadan kâğıt-kalemle problem ve ispat çözümü olmalı.",
        example: "45 dakikalık MIT 18.01SC videosu izledikten sonra en az 75–90 dakika sadece problem seti çöz."
      },
      {
        id: "ag-3",
        title: "Çözüm Anahtarına 2 Dakikada Bakma",
        trap: "Zor soruda 2 dakika takılıp hemen cevaba bakmak, beynin nöral bağlantı kurduğu tek an olan 'üretken mücadele'yi (productive struggle) yok eder.",
        rule: "Bir problemde en az 15–20 dakika farklı açılardan uğraş; çözüme bakmak yerine Sokratik Koçtan yalnızca 1 küçük ipucu iste.",
        example: "İspat sorusunda tıkandığında cevabı açma; 'Hangi tanımı henüz kullanmadım?' sorusunu sor."
      },
      {
        id: "ag-4",
        title: "Kaynak Biriktirme (Resource Hoarding) Hastalığını Bitir",
        trap: "50 PDF indirip 120 yer imi kaydetmek ilerleme hissi verir ama gerçekte sıfır matematik üretir.",
        rule: "Aynı anda sadece 1 aşamada (ve en fazla 1 paralel destek konusunda) çalış; o aşamadaki 4 alt konunun Mastery Check'ini geçmeden yeni kitap indirme.",
        example: "M3 bitmeden M7 Gerçek Analiz PDF'leri arasında kaybolma; her aşamanın kendi zamanı var."
      },
      {
        id: "ag-5",
        title: "Sınav Hilesi ile Kavramsal Anlayışı Karıştırma",
        trap: "Lise tarzı mekanik soru ezberi veya 'kısa yol formülleri' üniversite ispatlarında ve AI makalelerinde tamamen işe yaramaz.",
        rule: "Her önemli teoremi (Zincir Kuralı, SVD, Bayes, Jensen, KKT) en az bir kez kendi elinle türet ve geometrik anlamını 2 cümleyle açıkla.",
        example: "Matris çarpımını sadece 'satır × sütun' diye değil, 'sütunların lineer kombinasyonu ve uzayın dönüşümü' olarak gör."
      },
      {
        id: "ag-6",
        title: "Teoriyi Koddan ve Fizikten Koparma",
        trap: "Sadece soyut kâğıt üzerinde kalan matematik 3 ay sonra unutulur; kodla ve gerçek mühendislikle bağlanınca kalıcı olur.",
        rule: "Her aşama sonunda mutlaka bir NumPy/PyTorch doğrulaması veya TGU Racing / AI mini deneyi (Milestone Project) çalıştır.",
        example: "SVD öğrendiğinde sadece 2×2 elle hesaplama yapma; 15 satır NumPy ile bir görüntüyü düşük rankla sıkıştırıp gözünle gör."
      }
    ],

    studyProtocol: [
      {
        step: 1,
        title: "Görsel Sezgi & Çekirdek Teori",
        ratio: "%30 Teori",
        detail: "Konuya önce 10–15 dakikalık görsel sezgi (3Blue1Brown / Seeing Theory) ile başla, ardından ana üniversite dersini (MIT/Harvard) veya açık kitabı aktif not alarak takip et. Tanımları ve teorem koşullarını kendi cümlelerinle yaz."
      },
      {
        step: 2,
        title: "Aktif Problem & İspat Mücadelesi",
        ratio: "%55 Problem",
        detail: "Ekranı kapat, boş kâğıt ve kalemle problem setlerine gir. Her soruda çözüme bakmadan en az 15–20 dakika uğraş. Yapamadığın her soru senin gerçek gelişim noktandır; hata defterine 'neden takıldım?' notuyla kaydet."
      },
      {
        step: 3,
        title: "Kodla Doğrulama & Fiziksel Köprü",
        ratio: "%10 Kod / Deney",
        detail: "Kâğıt üzerinde türettiğin gradyanı, SVD'yi, FFT'yi veya olasılık dağılımını 20 satır Python (NumPy/Matplotlib/PyTorch) ile doğrula. Mümkünse TAÜ / TGU Racing veya AI modelindeki karşılığına bağla."
      },
      {
        step: 4,
        title: "Aralıklı Tekrar & Feynman Testi",
        ratio: "%5–15 Tekrar",
        detail: "Hafta sonu (Pazar 45 dk) o hafta öğrendiğin ana teoremleri kitaba bakmadan boş sayfaya yeniden türet (Feynman Tekniği). 1 hafta ve 1 ay sonra 'hata defterindeki' soruları tekrar çöz."
      }
    ],

    socraticMathCoachPrompt: `Sen benim kişisel, disiplinli ama sabırlı Sokratik Matematik Koçumsun.
Profilim: Lise matematiği düzeyinden geliyorum, Türk-Alman Üniversitesi (TAÜ) öğrencisiyim (Almanca Hazırlık aşamasındayım), TGU Racing elektrikli araç (inverter/motor) projesinde çalışıyorum ve 18–24 ay içinde sıfırdan yapay zekâ araştırması yapabilecek matematiksel derinliğe ulaşmak istiyorum.

KESİN KURALLARIN:
1. ASLA doğrudan tam çözümü veya nihai cevabı hemen verme! Ben açıkça "pes ettim, tam çözümü göster" demedikçe cevabı sakla.
2. Önce benim mevcut sezgimi ve ne denediğimi sor. Yanlış bir adım attığımda "yanlış" deyip geçme; hatayı kendimin yakalayacağı tek bir hedef soru sor.
3. Karmaşık bir teoremi veya problemi en küçük atomik adımlara böl; her turda YALNIZCA 1 adım ilerle ve benden o adımı kâğıt-kalemle yapmamı iste.
4. Gerektiğinde kavramın (a) geometrik/görsel sezgisi, (b) AI/derin öğrenme karşılığı ve (c) elektrik/kontrol mühendisliği karşılığını 1-2 cümleyle bağla.
5. Her yeni kavram geçtiğinde parantez içinde Almanca ve İngilizce karşılığını ver (ör. Özdeğer — DE: Eigenwert, EN: Eigenvalue).
6. Ben doğru sonuca ulaştığımda, gerçekten anlayıp anlamadığımı ölçmek için 1 tane "ters köşe" kavramsal kontrol sorusu (Mastery Check) sor.

Şimdi hazırsan, şu an çalıştığım aşamayı ve takıldığım soruyu paylaşmamı iste.`,

    tauContext: {
      intro: "Türk-Alman Üniversitesi (Beykoz) Almanca Hazırlık yılı, Türkiye'de bir mühendislik öğrencisinin eline geçebilecek en büyük stratejik fırsattır. 1. sınıftaki Alman ekolü Analysis I–II ve Lineare Algebra I–II dersleri yüksek tempolu ve ispat ağırlıklıdır; hazırlık yılında M0–M3 aşamalarını bitirerek 1. sınıfa devasa bir avantajla başlarsın.",
      tips: [
        "Beykoz Hazırlık Temposu (Günde 90 Dakika Altın Blok): Sabah veya akşam Almanca dersleri dışında her gün kesintisiz 90 dakikalık (haftada 10–12 saat) tek bir matematik bloğu ayır. 1 yıl sonunda M0, M1, M2 ve M3'ün büyük bölümünü bitirmiş olursun.",
        "Almanca Terminoloji Avantajı (Çift Dilli Kaldıraç): İngilizce ana kaynaklarla (MIT/Axler) derinliği kurarken, her hafta 2 saat 'Mathe für Nicht-Freaks' (Wikibooks) okuyarak Almanca matematik terimlerini (Folge, Grenzwert, Stetigkeit, Eigenwert) şimdiden refleks haline getir.",
        "1. Sınıf Analysis & Lineare Algebra Şokunu Sıfırla: Alman mühendislik fakültelerinde ilk yıl eleme dersleri Analysis I ve Lineare Algebra I'dir. M1 (Book of Proof) + M2 + M3'ü önceden görmek seni sınıfta yalnızca geçmekle kalmayıp araştırma grubu kuracak seviyeye taşır.",
        "TGU Racing Mühendislik Köprüsü: Formula Student elektrikli araçtaki inverter PWM harmoniklerini (M5 Fourier), PMSM motor Clarke-Park dönüşümlerini (M3 Ortogonal Matrisler) ve batarya/kontrol dinamiğini (M5 ODE/Laplace) çalıştığın matematikle doğrudan eşleştir; soyut teoriyi gerçek donanımla pekiştir."
      ],
      glossaryDe: [
        { de: "die Menge", tr: "Küme", en: "Set", stage: "M1", note: "Kümeler teorisinin temel nesnesi (Mengenlehre)." },
        { de: "der Beweis", tr: "İspat", en: "Proof", stage: "M1", note: "Direkter Beweis, Widerspruchsbeweis (çelişkiyle ispat)." },
        { de: "vollständige Induktion", tr: "Matematiksel Tümevarım", en: "Mathematical Induction", stage: "M1", note: "Induktionsanfang (taban) + Induktionsschritt (adım)." },
        { de: "injektiv / surjektiv / bijektiv", tr: "Birebir / Örten / Bijektif", en: "Injective / Surjective / Bijective", stage: "M1", note: "Fonksiyonların terslenebilirlik (Umkehrbarkeit) şartı." },
        { de: "die Folge / die Reihe", tr: "Dizi / Seri", en: "Sequence / Series", stage: "M2", note: "Konvergente Folge (yakınsak dizi), Taylorreihe (Taylor serisi)." },
        { de: "der Grenzwert (Limes)", tr: "Limit", en: "Limit", stage: "M2", note: "Analysis I'in kalbi; ε-δ tanımıyla kurulur." },
        { de: "die Stetigkeit", tr: "Süreklilik", en: "Continuity", stage: "M2", note: "Gleichmäßige Stetigkeit = Düzgün süreklilik." },
        { de: "die Ableitung", tr: "Türev", en: "Derivative", stage: "M2", note: "Partielle Ableitung (kısmi türev), Kettenregel (zincir kuralı)." },
        { de: "der Vektorraum", tr: "Vektör Uzayı", en: "Vector Space", stage: "M3", note: "Untervektorraum (alt uzay), Basis (taban), Dimension." },
        { de: "lineare Abbildung", tr: "Lineer Dönüşüm", en: "Linear Map", stage: "M3", note: "Kern (çekirdek) ve Bild (görüntü/sütun uzayı) ile tanımlanır." },
        { de: "das Skalarprodukt", tr: "İç Çarpım (Skaler Çarpım)", en: "Inner / Dot Product", stage: "M3", note: "Ortogonallik ve Attention benzerlik skorlarının temeli." },
        { de: "der Eigenwert / Eigenvektor", tr: "Özdeğer / Özvektör", en: "Eigenvalue / Eigenvector", stage: "M3", note: "Av = λv; spektral analiz ve kararlılık anahtarı." },
        { de: "Singulärwertzerlegung (SWZ)", tr: "Tekil Değer Ayrıştırması (SVD)", en: "Singular Value Decomposition", stage: "M3", note: "A = UΣV^T; PCA ve LoRA düşük-rank ayrıştırmasının temeli." },
        { de: "die Zufallsvariable", tr: "Rastgele Değişken", en: "Random Variable", stage: "M4", note: "Diskrete (ayrık) ve stetige (sürekli) dağılımlar." },
        { de: "der Erwartungswert", tr: "Beklenen Değer (Beklenti)", en: "Expected Value", stage: "M4", note: "E[X]; kayıp fonksiyonlarının teorik ortalaması." },
        { de: "die Varianz / Kovarianz", tr: "Varyans / Kovaryans", en: "Variance / Covariance", stage: "M4", note: "Dağılım yayılımı ve çok değişkenli Gauss matrisi." },
        { de: "Differentialgleichung (DGL)", tr: "Diferansiyel Denklem", en: "Differential Equation", stage: "M5", note: "Gewöhnliche DGL (ODE) ve Partielle DGL (PDE)." },
        { de: "Fourier-Transformation", tr: "Fourier Dönüşümü", en: "Fourier Transform", stage: "M5", note: "Zaman → Frekans geçişi; inverter harmonik ve sinyal analizi." },
        { de: "konvexe Optimierung", tr: "Konveks Optimizasyon", en: "Convex Optimization", stage: "M6", note: "Yerel minimumun global minimum olduğu optimizasyon sınıfı." },
        { de: "der Maßraum / Hilbert-Raum", tr: "Ölçü Uzayı / Hilbert Uzayı", en: "Measure Space / Hilbert Space", stage: "M7", note: "İleri olasılık (Ω, F, P) ve fonksiyonel analiz temeli." }
      ]
    }
  };

  if (DATA.MASCOT_TAB_TIPS) {
    DATA.MASCOT_TAB_TIPS.matematik = "Lise matematiğinden araştırma düzeyine 9 aşamalı sıfır-çöp plan! Her aşamada 4 alt konuyu işaretle, haftalık saatini Kişisel Planlayıcıda ayarla ve TAÜ Almanca terim sözlüğüyle 1. sınıfa önde başla.";
  }
})();
