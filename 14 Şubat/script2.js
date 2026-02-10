// SENİN ÇİÇEK OLUŞTURMA KODUN
document.querySelectorAll('.flower-container').forEach(el => {
  el.innerHTML = `<div class="flower-top">
                  <div class="flower-petal flower-petal__1"></div>
                  <div class="flower-petal flower-petal__2"></div>
                  <div class="flower-petal flower-petal__3"></div>
                  <div class="flower-petal flower-petal__4"></div>
                  <div class="flower-petal flower-petal__5"></div>
                  <div class="flower-petal flower-petal__6"></div>
                  <div class="flower-petal flower-petal__7"></div>
                  <div class="flower-petal flower-petal__8"></div>
                  <div class="flower-circle"></div>
                  <div class="flower-light flower-light__1"></div>
                  <div class="flower-light flower-light__2"></div>
                  <div class="flower-light flower-light__3"></div>
                  <div class="flower-light flower-light__4"></div>
                  <div class="flower-light flower-light__5"></div>
                  <div class="flower-light flower-light__6"></div>
                  <div class="flower-light flower-light__7"></div>
                  <div class="flower-light flower-light__8"></div>
                  </div>

                  <div class="flower-bottom">
                  <div class="flower-stem"></div>
                  <div class="flower-leaf flower-leaf__1"></div>
                  <div class="flower-leaf flower-leaf__2"></div>
                  <div class="flower-leaf flower-leaf__3"></div>
                  <div class="flower-leaf flower-leaf__4"></div>
                  <div class="flower-leaf flower-leaf__5"></div>
                  <div class="flower-leaf flower-leaf__6"></div>

                  <div class="flower-grass flower-grass__1"></div>
                  <div class="flower-grass flower-grass__2"></div>
                  <div class="flower-grass flower-grass__3"></div>
                  <div class="flower-grass flower-grass__4"></div>
                  </div>`;
    });

// Çiçek animasyonu başlatma
const flowers = Array.from(document.querySelectorAll('.flower-container'));
const animatedClass = 'animate';
flowers[0].classList.add(animatedClass);

setTimeout(() => {
    // Diğer çiçekleri büyütme döngüsü
    let remaining = flowers.slice(1);
    const interval = setInterval(() => {
        if (remaining.length === 0) {
            clearInterval(interval);
            startTypewriter(); // Çiçekler çıkmaya başladıktan sonra yazıyı başlat
            return;
        }
        const randomIndex = Math.floor(Math.random() * remaining.length);
        const el = remaining.splice(randomIndex, 1)[0]; 
        el.classList.add(animatedClass);
    }, 500);
}, 2000);

// DAKTİLO YAZISI KODU
// ... Çiçek kodların aynı kalıyor ...

const textToType = `Hatunumm, Sevgilimm, Herşeyimmm,
Bir tanemm, Biriciğimm, Güzelimmm;
Seni hayatımda tutmak benim için bir tercih değil, içimden gelen bir gerçek. Ne yaşarsak yaşayalım, ne kadar zorlanırsak zorlanalım, senden vazgeçmek gibi bir düşünceye yer yok bu hayatta. Zaman bazen yorar, insanlar karıştırır, hayat önümüze engeller koyar ama ben hatunumunn arkasında dururum ve onu hiç bırakmam. Sana olan hislerim geçici bir heves değil, anlık bir duygu hiç değil. Ne olursa olsun ne yaşarsam yaşayalım senden asla soğumayacağım. Seni cooook seviyorumm ve bu sevgi korkudan değil, cesaretten geliyor. Beraber olduğumuz sürece her şeyin üstesinden gelebileceğimize inanıyorum. Çünkü ben kaçmayı değil, seninle kalmayı seçiyorum. Sonsuza kadar sevgiliciğinnn olmayı seçiyorum. Yan yana olduğumuzda her şey daha anlamlı, daha güçlü ve daha gerçek. Sana çicek veya hediye veremiyorum diye çok üzülüyorum bazen ama bu şeydeki tüm çiçekler ve niceleri sana feda olsunn. Her üzüldüğünde yanında olup sana sarılıp öpmek istiyorum ama çok uzağız. Ama biraz sabret sana söz veriyorum 2 sene sonra onların eline bırakmayacağım seni hep yanında olacağım erkek sözü veriyorum sana sevgilimmm. Ve biliyormusun sevgilimm seni o kadar seviyorum ve çok mutlu oluyorumkiii deftere yazı yazarken bile kelimeleri uzatıyorum ve hiç farketmiyorummm. Yani demem o ki sakın vazgeçme bizden. Biz bir bütünün 2 parçasıyız yavvv. Seni çok seviyorum o oe gibi olmayacağım hiçbir zaman sana söz veriyorum sen benim sahip olduğum tek şeysin sevgilimmm. Ben seni hiç birakmayacagimmm şartlar ne gerektirse bile yanından ayrılmayacağım. Ve biliyormusunn o sweat hala kokuyor. Gece yatarken ona sarılamıyorum çünküüü kokusu gider diye çok korkuyorumm. Ama gece yatmadan ve sabah kalkınca ilk yaptığım şey ona sarılıp elektrikli süpürgeye dönüşmek oluyorrrrr. Sonsuza kadar tek bir bütün kalmak istiyorum seninle hiç ayrılmamak. Neyse çok uzun oldu şimdi sende bana birkaç şey yaz diğer sayfada bana yazı yazman icin bir alan yaptım sana hatunummmm. Seni çok seviyorummm inşallah beğenirsinnnn...`; 
let charIndex = 0;

function startTypewriter() {
    const textElement = document.getElementById("typewriter-text");
    const nextButton = document.getElementById("nextBtn");

    function type() {
        if (charIndex < textToType.length) {
            textElement.innerHTML += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(type, 35);
        } else {
            // Yazı bittiğinde butonu görünür yap
            nextButton.style.display = "block";
            // Bazı tarayıcılarda display: block sonrası tıklama sorunu olmaması için:
            nextButton.style.opacity = "1";
            nextButton.style.pointerEvents = "auto";
        }
    }
    type();
}