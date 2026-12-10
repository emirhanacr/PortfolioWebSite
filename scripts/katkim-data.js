// Her proje kartının "Katkım" sayfasında gösterilecek verileri.
// process alanları taslaktır — kendi sürecine göre düzenleyebilirsin.
const KATKIM_PROJECTS = {
  1: {
    title: "Martı Kaptan — Ekolojik Simülasyon",
    image: "photos/projects/project-1.jpg",
    link: "https://emirhan-acar.itch.io/marti-kaptan",
    tools: ["Unity", "C#", "LLM", "Photoshop"],
    summary: "Sıfır atık bilincini yaygınlaştırmak amacıyla gönüllü bir ekip tarafından geliştirilen; oyuncuları deniz temizliği ve atık ayrıştırma pratiğiyle buluşturan, eğitici ve etkileşimli bir mobil oyun projesidir.",
    process: [
      "GDD tamamlanıp üzerine bir de teknik GDD yazmadan koda başlamadım; teknik GDD'de sistemleri, veri akışını ve mimari kararları netleştirdim.",
      "LLM ile çalışırken sürekli güncellenen bir memory bank tuttum, ardından sistem mimarisini kurgulamaya kod yazmaktan çok daha fazla zaman ayırdım.",
      "Proje mekaniklerini ve karakter kontrolcüsünü Unity ve C# ile geliştirdim.",
      "UI görselleri ve doku çalışmaları boyut sıkıntısı olduğunda Photoshop'ta düzenleyip oyuna aktardım.",
      "Tek bir monolitik oyun mantığı yerine birbirinden habersiz çalışan bağımsız sistemler kurdum: EventBus üzerinden haberleşen, Singleton yerine ServiceLocator'a bağımlı, ReactiveProperty ile veri değiştiğinde kendini güncelleyen bir mimari.",
      "Denizaltı sahnesinde depo ve kirlilik state'lerini reaktif veri olarak tuttum, UI'ı bu veriye event ile bağlayarak hiçbir sistemin bir diğerinin iç yapısını bilmesine gerek bırakmadım.",
      "Tanker sahnesinde taşıyıcı bandı fizik motoru yerine Lerp/interpolasyonla sürdüm, nesneleri Instantiate/Destroy yerine Object Pool'dan çekerek performans bütçesini mimari kararla garantiye aldım.",
      "Ses ve kayıt katmanını ayrı bir sorumluluk olarak izole ettim: AudioManager event'leri dinleyip pitch varyasyonuyla ASMR hissi üretirken, SaveManager oyunu hiç dondurmadan asenkron olarak diske yazdı.",
      "Oyun içi animasyonları Unity Animator ile kurguladım."
    ]
  },
  2: {
    title: "Giga Pap — İndie Mobil Oyun",
    image: "photos/projects/project-2.jpg",
    link: "https://yusufatasoy.itch.io/giga-pap",
    tools: ["Unity", "C#", "LLM"],
    summary: "Dünyayı kurtarmak için nesli tükenmekte olan arılardan son 3'ünü koruduğunuz 2 boyutlu boss fight'a sahip tadı damağınızda kalacak mobil oyun projesidir.",
    process: [
      "GDD tamamlanıp üzerine bir de teknik GDD yazmadan koda başlamadım; teknik GDD'de sistemleri, veri akışını ve mimari kararları netleştirdim.",
      "LLM ile çalışırken sürekli güncellenen bir memory bank tuttum, ardından sistem mimarisini kurgulamaya kod yazmaktan çok daha fazla zaman ayırdım.",
      "Boss fight mekaniklerini ve oyuncu kontrolcüsünü Unity üzerinde C# ile kurguladım.",
      "Mimariyi tamamen event-driven kurdum; hiçbir sistem bir diğerine doğrudan referans vermedi, aralarındaki tüm iletişim tip-güvenli bir event bus üzerinden aktı.",
      "Arayüzü dağınık controller'lara bölmek yerine tek bir yöneticide topladım, böylece her panelin davranışını tek bir dosyadan okuyabildim.",
      "Bir state machine ile oyunun her anını netleştirdim; menüden tutorial'a, savunmadan zafere her geçiş tek bir kapıdan yönetildi.",
      "Her sistemi kendi sorumluluğunu bilecek, birbirine karışmadan büyüyecek şekilde tasarladım; bu da projeyi genişletirken kırılganlığı en aza indirdi.",
      "Seviye tasarımı ve dengelemeyi ekip içinde iteratif olarak test ederek şekillendirdim."
    ]
  },
  3: {
    title: "Just Drive — Level Design Projesi",
    image: "photos/projects/project-3.jpg",
    link: "https://emirhan-acar.itch.io/",
    tools: ["Unreal Engine", "Blender"],
    summary: "Gece sürüşüne çıktığınız sizi bekleyen nascar pistinde ve kayıp şehirde gezebildiğiniz bu yolda garipliklerle karşılacağınız unreal projemizdir. Assetler blender'da modellenmiştir.",
    process: [
      "Seviye tasarımını ve atmosferi Unreal Engine içinde kurdum.",
      "Sahnedeki assetleri Blender'da modelleyip Unreal'e aktardım."
    ]
  },
  4: {
    title: "Project Minguinho — Rig, Animasyon, Modelleme",
    video: { mp4: "photos/projects/project-4.mp4", webm: "photos/projects/project-4.webm" },
    link: "https://emirhan-acar.itch.io/",
    tools: ["Blender", "Premiere Pro"],
    summary: "Modeli, riglemesi ve animasyonu bana aittir.",
    process: [
      "Karakter modelini Blender'da baştan sona oluşturdum.",
      "Rig ve animasyonları yine Blender içinde hazırladım.",
      "Son montaj ve kurguyu Premiere Pro ile tamamladım."
    ]
  },
  5: {
    title: "Rabbit Hole — Roguelike İndie Oyun",
    image: "photos/projects/project-5.jpg",
    link: "https://red-panda-studioo.itch.io/rabbit-hole",
    tools: ["Unity", "C#", "Photoshop","LLM"],
    summary: "Giriştiğimiz en uzun soluklu olabilecek random level generator içeren projemizdir. Karakterimiz bir buton ile dünyaya açılıp düşmanlarla savaşır. Kısıldığı labaratuvardan çıkmaya çalışır.",
    process: [
      "GDD tamamlanıp üzerine bir de teknik GDD yazmadan koda başlamadım; teknik GDD'de sistemleri, veri akışını ve mimari kararları netleştirdim.",
      "LLM ile çalışırken sürekli güncellenen bir memory bank tuttum, ardından sistem mimarisini kurgulamaya kod yazmaktan çok daha fazla zaman ayırdım.",
      "Random level generator sistemini Unity ve C# ile yazdım.",
      "Karakter ve düşman davranışlarını kod tarafında kurguladım.",
      "Görsel varlıkları Photoshop ile hazırladım."
    ]
  },
  6: {
    title: "Siege Of Fortune - İndie Oyun",
    image: "photos/projects/project-6.jpg",
    link: "https://red-panda-studioo.itch.io/siege-of-fortune",
    tools: ["Blender", "Unity", "Photoshop"],
    summary: "Kale savunması temalı, oyunlaştırma fikrini benim önerdiğim ancak geliştirme sürecinde tamamlanamamış bir indie oyun projesidir.",
    process: [
      "Oyunlaştırma fikrini ben önerdim ve projede game designer olarak da yer aldım.",
      "Kaleyi ve üzerindeki modelleri low poly olarak Blender'da modelledim.",
      "UI tasarımlarını ben yaptım ve Photoshop ile hazırladım.",
      "Proje geliştirme sürecinde tamamlanmadan sonlandı."
    ]
  },
  8: {
    title: "Rüya Ağacı — Bulmaca & Macera Oyunu",
    image: "photos/projects/project-8-wide.jpg",
    link: "https://red-panda-studioo.itch.io/rya-aac",
    tools: ["Unity", "C#", "LLM"],
    summary: "Teknopark İstanbul ev sahipliğindeki Oyun Sende Game Jam'de 2.'lik ödülü kazanan; Osman Bey'in Şeyh Edebali'nin evinde gördüğü çorak bir rüyada geçen birinci şahıs bulmaca macera oyunudur. Nesneler arasında hareket, sıçrayış ve uzama özelliklerini aktararak engelleri aşar; her bölüm sonunda çorak dünyayı yeniden yeşertirsiniz.",
    process: [
      "Oyun Sende Game Jam'in 'Bir Varmış, Bir Yokmuş' teması doğrultusunda geliştirici (Developer) rolüyle mekanik ve sistem kodlamasını üstlendim.",
      "Nesneler arasında Hareket, Sıçrayış ve Uzama özelliklerini birbirine aktarma üzerine kurulu temel bulmaca mekaniğini ve birinci şahıs etkileşim sistemini Unity ve C# ile kurguladım.",
      "Bölüm sonlarında çorak vadinin yeşermesi, derenin dolması, otakların ve caminin yükselmesi gibi dünyayı dönüştüren sekansları oyun akışına entegre ettim.",
      "Geliştirme ve araç üretimi sürecinde LLM (Claude) desteğinden faydalanarak game jam süresini verimli kullandım ve çıktıları proje mimarisine uyarladım."
    ]
  },
  9: {
    title: "Aloft — Atmosferik Hikaye Oyunu",
    image: "photos/projects/project-9-wide.jpg",
    link: "https://olcayayv.itch.io/aloft",
    tools: ["Unity", "C#"],
    summary: "Parlak bir öğleden sonra rüzgarın uçurtmasını alıp götürmesiyle masum çocukluk dünyasından savaşın soğuk ve gri gerçekliğine sürüklenen bir çocuğun yolculuğunu çevre, ışık ve ses üzerinden sözsüz olarak anlatan 2.5D atmosferik hikaye oyunudur.",
    process: [
      "Projede geliştirici (Developer) olarak yer alıp 2.5D karakter kontrolcüsü ve oynanış mekaniklerini Unity ve C# ile geliştirdim.",
      "Hafif ve ağır engelleri itme-çekme, raylı vagonu hareket ettirme ile tanklardan ve arama projektörlerinden gizlenme mekaniklerini kodladım.",
      "Her biri kendi kamera kurgusuna, müziğine ve atmosferine sahip 5 bölüm arasındaki geçişleri, renk paletinin sıcak pastellerden kül grisine dönüşümünü ve çevresel etkileşimleri entegre ettim."
    ]
  },
  10: {
    title: "Infinity Science — İnteraktif Kurgu",
    image: "photos/projects/project-10.jpg",
    link: "https://emirhan-acar.itch.io/infinity-science",
    tools: ["Photoshop", "Twine", "HTML5"],
    summary: "Topkapı Üniversitesi Level Tasarımı dersi kapsamında 3 kişilik bir ekiple Twine oyun motoru kullanılarak geliştirilen; oyuncunun seçimleriyle yön verdiği ve 5 farklı sona ulaşabilen tekinsiz atmosferli bir interaktif hikaye projesidir.",
    process: [
      "Üretken yapay zeka kullanılmadan geliştirilen projede görsel tasarım sorumluluğunu üstlendim.",
      "Oyunun tekinsiz atmosferini ve gerilim tonunu destekleyen sahne, kapak ve arayüz görsellerini hazırladım.",
      "Dallanan hikaye yapısına ve 5 farklı sona uyum sağlayacak görsel dili ekip arkadaşlarımla birlikte Twine (HTML5) yapısına entegre ettim."
    ]
  }
};
