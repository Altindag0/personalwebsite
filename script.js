// DİL YÖNETİMİ & TARAYICI HAFIZASI (LocalStorage)
const savedLang = localStorage.getItem('selectedLang');
let currentLanguage = savedLang ? savedLang : 'tr'; // Kaydedilmiş dil yoksa Türkçe başlar

const languageData = {
    tr: {
        "nav.home": "Ana Sayfa",
        "nav.about": "Hakkımda",
        "nav.projects": "Projeler",
        "nav.contact": "İletişim",
        "hero.greeting": "Merhaba, ben",
        "hero.sub": "Oyun teknolojileri ve modern web sistemleri geliştiriyorum. Temiz kod ve atmosferik deneyimler odak noktam.",
        "hero.btn.projects": "Projelerimi Gör",
        "hero.btn.contact": "İletişime Geç",
        "about.title": "Hakkımda",
        "about.desc": "Yazılım geliştirme alanında kendimi özellikle oyun teknolojileri ve web sistemleri üzerine geliştiriyorum. Unity motoru ile atmosferik ve mekanik odaklı deneyimler üretirken, web ve backend tarafında modern, kullanıcı odaklı sistemler tasarlıyorum.",
        "projects.title": "Projelerim",
        "projects.btn.inspect": "İncele",
        "projects.ps1.category": "Oyun Geliştirme",
        "projects.ps1.title": "PS1 Style Horror Game",
        "projects.samurai.category": "Web Geliştirme",
        "projects.samurai.title": "The Way Of Samurai Website",
        "projects.jarvis.category": "Python / Yapay Zeka",
        "projects.jarvis.title": "Jarvis Voice Assistant",
        "contact.title": "İletişim",
        "contact.subtitle": "Bana Ulaşın",
        "contact.desc": "Benimle iletişime geçmek isterseniz, formu doldurabilir veya direkt olarak e-posta adresimden bana yazabilirsiniz.",
        "contact.email.label": "EMAİL",
        "contact.location.label": "KONUM",
        "contact.location.value": "Almanya / Türkiye",
        "contact.discord.label": "DİSCORD",
        "contact.form.name.label": "Adınız",
        "contact.form.name.placeholder": "Adınızı girin",
        "contact.form.email.label": "Email",
        "contact.form.email.placeholder": "Email adresinizi girin",
        "contact.form.message.label": "Mesaj",
        "contact.form.message.placeholder": "Mesajınızı yazın",
        "contact.form.submit": "Gönder",
        "footer.text": "© 2026 Efe Altındağ | Tüm Hakları Saklıdır.",
        "projects.archiver.category": "Oyun Geliştirme",
        "projects.archiver.title": "The Archiver Game",
        "projects.downloader.category": "Tarayıcı Eklentisi",
        "projects.downloader.title": "High-Res Image Downloader",
        "projects.csdle.category": "Web Oyunu",
        "projects.csdle.title": "CSdle - Daily CS2 Trivia"
    },
    en: {
        "nav.home": "Home",
        "nav.about": "About",
        "nav.projects": "Projects",
        "nav.contact": "Contact",
        "hero.greeting": "Hello, I'm",
        "hero.sub": "I develop game technologies and modern web systems. Clean code and atmospheric experiences are my focus.",
        "hero.btn.projects": "View Projects",
        "hero.btn.contact": "Contact Me",
        "about.title": "About Me",
        "about.desc": "In the software development field, I specialize in game technologies and web systems. While creating atmospheric and mechanic-focused experiences with Unity, I design modern, user-centric systems for web and backend.",
        "projects.title": "My Projects",
        "projects.btn.inspect": "Inspect",
        "projects.ps1.category": "Game Development",
        "projects.ps1.title": "PS1 Style Horror Game",
        "projects.samurai.category": "Web Development",
        "projects.samurai.title": "Samurai History Portal",
        "projects.jarvis.category": "Python / AI",
        "projects.jarvis.title": "Jarvis Voice Assistant",
        "contact.title": "Contact",
        "contact.subtitle": "Get In Touch",
        "contact.desc": "If you want to get in touch, you can fill out the form or write to me directly via my email address.",
        "contact.email.label": "EMAIL",
        "contact.location.label": "LOCATION",
        "contact.location.value": "Germany / Turkey",
        "contact.discord.label": "DISCORD",
        "contact.form.name.label": "Your Name",
        "contact.form.name.placeholder": "Enter your name",
        "contact.form.email.label": "Email",
        "contact.form.email.placeholder": "Enter your email",
        "contact.form.message.label": "Message",
        "contact.form.message.placeholder": "Type your message",
        "contact.form.submit": "Send",
        "footer.text": "© 2026 Efe Altındağ | All Rights Reserved.",
        "projects.archiver.category": "Game Development",
        "projects.archiver.title": "The Archiver Game",
        "projects.downloader.category": "Browser Extension",
        "projects.downloader.title": "High-Res Image Downloader",
        "projects.csdle.category": "Web Game",
        "projects.csdle.title": "CSdle - Daily CS2 Trivia"
    },
    de: {
        "nav.home": "Startseite",
        "nav.about": "Über mich",
        "nav.projects": "Projekte",
        "nav.contact": "Kontakt",
        "hero.greeting": "Hallo, ich bin",
        "hero.sub": "Ich entwickle Spieltechnologien und moderne Web-Systeme. Sauberer Code und atmosphärische Erlebnisse stehen bei mir im Fokus.",
        "hero.btn.projects": "Meine Projekte",
        "hero.btn.contact": "Kontakt aufnehmen",
        "about.title": "Über mich",
        "about.desc": "Im Bereich der Softwareentwicklung spezialisiere ich mich auf Spieltechnologien und Web-Systeme. Während ich mit der Unity-Engine atmosphärische und mechanikfokussierte Erlebnisse erschaffe, entwickle ich im Web- und Backend-Bereich moderne, benutzerorientierte Systeme.",
        "projects.title": "Meine Projekte",
        "projects.btn.inspect": "Ansehen",
        "projects.ps1.category": "Spieleentwicklung",
        "projects.ps1.title": "PS1 Style Horror Game",
        "projects.samurai.category": "Webentwicklung",
        "projects.samurai.title": "Samurai History Portal",
        "projects.jarvis.category": "Python / KI",
        "projects.jarvis.title": "Jarvis Voice Assistant",
        "contact.title": "Kontakt",
        "contact.subtitle": "Schreib mir",
        "contact.desc": "Wenn du mit mir in Kontakt treten möchtest, kannst du das Formular ausfüllen oder mir direkt eine E-Mail schreiben.",
        "contact.email.label": "E-MAIL",
        "contact.location.label": "STANDORT",
        "contact.location.value": "Deutschland / Türkei",
        "contact.discord.label": "DISCORD",
        "contact.form.name.label": "Dein Name",
        "contact.form.name.placeholder": "Gib deinen Namen ein",
        "contact.form.email.label": "E-Mail",
        "contact.form.email.placeholder": "Gib deine E-Mail-Adresse ein",
        "contact.form.message.label": "Nachricht",
        "contact.form.message.placeholder": "Schreib deine Nachricht",
        "contact.form.submit": "Senden",
        "footer.text": "© 2026 Efe Altındağ | Alle Rechte vorbehalten.",
        "projects.archiver.category": "Spieleentwicklung",
        "projects.archiver.title": "The Archiver Game",
        "projects.downloader.category": "Browser-Erweiterung",
        "projects.downloader.title": "High-Res Image Downloader",
        "projects.csdle.category": "Web-Spiel",
        "projects.csdle.title": "CSdle - Daily CS2 Trivia"
    }
};

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('selectedLang', lang); // Dili tarayıcıya kaydet
    
    // Butondaki TR / EN yazısını güncelle
    document.getElementById('current-lang-text').textContent = lang.toUpperCase();

    document.querySelectorAll('[data-lang-key]').forEach(element => {
        const key = element.getAttribute('data-lang-key');
        if (languageData[lang] && languageData[lang][key]) {
            const text = languageData[lang][key];
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.setAttribute('placeholder', text);
            } else {
                element.innerHTML = text; // innerHTML kullandık çünkü <br> gibi etiketler gelebilir
            }
        }
    });
    document.documentElement.lang = lang;
    // Eğer bir proje detayı açıksa, onu da yeni dile göre güncelle
    if (currentOpenProject) {
        updateShowcase(currentOpenProject);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Sayfa açıldığında kaydedilmiş dili uygula
    setLanguage(currentLanguage);

    // --- Dil Menüsü Açma/Kapatma Olayları ---
    const langBtn = document.getElementById('lang-btn');
    const langMenu = document.getElementById('lang-menu');
    const langOptions = document.querySelectorAll('.lang-menu li');
    const arrowIcon = langBtn.querySelector('.fa-chevron-up, .fa-chevron-down');

    // Butona tıklanınca menüyü aç/kapat
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Tıklamanın sayfaya yayılmasını engelle
        langMenu.classList.toggle('open');
        
        // Oku Döndür
        if (langMenu.classList.contains('open')) {
            arrowIcon.style.transform = "rotate(180deg)";
        } else {
            arrowIcon.style.transform = "rotate(0deg)";
        }
    });

    // Menüden dil seçildiğinde
    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            const selectedLang = option.getAttribute('data-lang');
            setLanguage(selectedLang);
            langMenu.classList.remove('open');
            arrowIcon.style.transform = "rotate(0deg)"; // Oku eski haline getir
        });
    });

    // Sayfanın boş bir yerine tıklanırsa menüyü kapat
    window.addEventListener('click', () => {
        if (langMenu.classList.contains('open')) {
            langMenu.classList.remove('open');
            arrowIcon.style.transform = "rotate(0deg)";
        }
    });
});

// -- BURADAN AŞAĞISI ÖNCEKİ KODLARINLA AYNI (Daktilo Efekti, Showcase, Canvas vs.) --

// 1. Daktilo Efekti (Daha profesyonel unvanlar)
const textElement = document.getElementById('typewriter');
const phrases = ["Software Developer", "Unity Game Dev", "Web Developer"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000); 
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeEffect, 500);
    } else {
        const speed = isDeleting ? 30 : 70; // Yazma hızını biraz daha akıcı yaptık
        setTimeout(typeEffect, speed);
    }
}
document.addEventListener('DOMContentLoaded', typeEffect);

// 2. Hareketli Parçacık Arka Planı (Daha soft, yavaş ve profesyonel)
const canvas = document.getElementById('canvas-bg');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5; // Boyutları küçülttük
        this.speedX = (Math.random() * 0.5) - 0.25; // Hızı azalttık
        this.speedY = (Math.random() * 0.5) - 0.25;
        this.color = 'rgba(59, 130, 246, 0.4)'; // Göz yormayan transparan mavi
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 12000; // Parçacık yoğunluğunu biraz azalttık
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

init();
animate();

// Scroll Fade Animation
const faders = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
    faders.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
});

// Navbar Scroll Efekti
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const showcaseData = {
    tr: {
        "ps1-horror": {
            title: "PS1 Style Horror Game",
            img: "img/dw2.png",
            tags: ["Unity 3D", "C#", "Level Design", "Post-Processing"],
            desc: "Bu proje, Resident Evil ve Silent Hill gibi PS1 dönemi klasiklerinden ilham alan, atmosferik bir psikolojik korku oyunudur.<br><br><b>Oynanış Döngüsü:</b> Oyuncuyu sürekli tetikte tutan bir keşif sistemi, zorlu çevresel bulmacalar ve son derece kısıtlı kaynak yönetimi üzerine kurulu. Nostaljik düşük poligon (low-poly) texture'ları, modern Unity aydınlatma ve sis efektleriyle harmanlayarak eşsiz bir klostrofobik his yarattım. Aynı zamanda arka planda anlatılan sıradışı hikaye ile kullanıcı evrenin içine rahatça girebiliyor, kendini karakterin yerine koyabiliyor.",
            links: [
                { text: "Oynanış Videosu <i class='fas fa-play'></i>", url: "#", class: "btn btn-primary" },
                { text: "GitHub", url: "#", class: "btn btn-outline" }
            ]
        },
        "samurai-web": {
            title: "Samurai History Portal",
            img: "img/samuraibg.png",
            tags: ["HTML5", "CSS3", "JavaScript", "UI/UX Tasarım"],
            desc: "Japon samuray tarihini, kültürünü ve ilkelerini 5 başlık altında interaktif bir şekilde kullanıcılara sunan, modern web teknolojileri ile kodlanmış geniş çaplı bir portal.<br><br><b>Özellikler:</b> Samuray'ın yolunu eserler üzerindeki etkisi, efsanevi samuraylar, tarihi olaylar, kültür, samuray'ın ruhu adı altında anlatan 5 adet başlık. Tamamen responsive, koyu tema odaklı ve kullanıcıyı yormayan akıcı bir navigasyon sistemi tasarlandı. Her başlık açıklayıcı bilgiler içeriyor.",
            links: [
                { text: "Canlı Site <i class='fas fa-external-link-alt'></i>", url: "#", class: "btn btn-primary" },
                { text: "GitHub", url: "#", class: "btn btn-outline" }
            ]
        },
        "jarvis-ai": {
            title: "Jarvis Voice Assistant",
            img: "img/jarv.png",
            tags: ["Python", "PiperTTS", "Ollama", "GUI"],
            desc: "İnternet bağlantısına ihtiyaç duymadan tamamen yerel bilgisayar donanımında (local) çalışan yapay zeka sesli asistan.<br><br><b>Teknik Altyapı:</b> Doğal insan sesi sentezi için PiperTTS ve güçlü dil anlama yetenekleri için Ollama modelleri kullanıldı. Özel tasarladığım grafiksel arayüz (GUI) sayesinde asistanın durumunu izleyebiliyor ve komutları çalıştırabiliyorsunuz.",
            links: [
                { text: "Kaynak Kodları <i class='fab fa-github'></i>", url: "#", class: "btn btn-primary" }
            ]
        },
        "archiver-game": {
            title: "The Archiver Game",
            img: "img/tar2.png",
            tags: ["Unity 3D", "C#", "Game Design", "Simulation"],
            desc: "Kaynakların tükendiği ve devletlerin yerini mega-şirketlerin aldığı distopik, brutalist bir evrende geçen simülasyon/bulmaca oyunu.<br><br><b>Oynanış Döngüsü:</b> Oyuncu, evrendeki ana gücü elinde tutan şirketin ofisinde arşivci olarak göreve başlar ve hikaye boyunca 10 günlük bir kotayı hatasız doldurmak zorundadır. Temel mekanik; yüksek baskı altında size verilen eşyaları detaylıca incelemek, doğru şekilde sınıflandırmak ve ilgili transfer hattına sevk etmektir.",
            links: [
                { text: "Oynanış Videosu <i class='fas fa-play'></i>", url: "#", class: "btn btn-primary" }
            ]
        },
        "image-downloader": {
            title: "High-Res Image Downloader",
            img: "img/ee.png",
            tags: ["JavaScript", "Browser Extension", "DOM Manipulation"],
            desc: "Web tarayıcıları için geliştirilmiş, kullanıcı deneyimini hızlandıran ve görsel toplamayı kolaylaştıran pratik bir eklenti (extension) projesi.<br><br><b>Özellikler:</b> Aktif edildiğinde, web sayfalarındaki görsellerin sağ üst köşesine şık bir indirme butonu enjekte eder. DOM manipülasyonu sayesinde sitelerin %90'ında sorunsuz çalışarak görselleri orijinal ve en yüksek kalitesiyle tek tıkla cihazınıza kaydetmenizi sağlar.",
            links: [
                { text: "Kaynak Kodları <i class='fab fa-github'></i>", url: "#", class: "btn btn-primary" }
            ]
        },
        "csdle": {
            title: "CSdle - Daily CS2 Trivia",
            img: "img/csdtr.png",
            tags: ["HTML/CSS/JS", "Web Game", "eSports", "UI/UX"],
            desc: "Popüler 'DLE' (Wordle benzeri) oyun mekaniklerini Counter-Strike 2 (CS2) ve e-spor evrenine taşıyan interaktif bir günlük bulmaca sitesi.<br><br><b>Özellikler:</b> Kullanıcılar her gün yenilenen harita tahminleri (mapdle), e-spor takımları (teamdle) veya silah görünümleri gibi farklı kategorilerde CS2 bilgilerini test ederler. Dinamik ipucu sistemi ve günlük galibiyet serisi (streak) modülü ile oyuncuları her gün siteye çeken bir yapıya sahiptir.",
            links: [
                { text: "Canlı Site <i class='fas fa-external-link-alt'></i>", url: "#", class: "btn btn-primary" },
                { text: "GitHub <i class='fab fa-github'></i>", url: "#", class: "btn btn-outline" }
            ]
        }
    },
    en: {
        "ps1-horror": {
            title: "PS1 Style Horror Game",
            img: "img/dw2.png",
            tags: ["Unity 3D", "C#", "Level Design", "Post-Processing"],
            desc: "This project is an atmospheric psychological horror game inspired by PS1 era classics like Resident Evil and Silent Hill.<br><br><b>Gameplay Loop:</b> Built around an exploration system that keeps the player on edge, challenging environmental puzzles, and strictly limited resource management. I combined nostalgic low-poly textures with modern Unity lighting and fog effects to create a unique claustrophobic feeling. At the same time, with the extraordinary story told in the background, the user can easily immerse themselves in the universe and relate to the character.",
            links: [
                { text: "Gameplay Video <i class='fas fa-play'></i>", url: "#", class: "btn btn-primary" },
                { text: "GitHub", url: "#", class: "btn btn-outline" }
            ]
        },
        "samurai-web": {
            title: "Samurai History Portal",
            img: "img/samuraibg.png",
            tags: ["HTML5", "CSS3", "JavaScript", "UI/UX Design"],
            desc: "A comprehensive portal coded with modern web technologies that presents the history, culture, and principles of Japanese samurai to users interactively under 5 headings.<br><br><b>Features:</b> 5 headings describing the samurai's path, its influence on artifacts, legendary samurai, historical events, culture, and the spirit of the samurai. A fully responsive, dark theme-focused, and user-friendly navigation system has been designed. Each heading contains explanatory information.",
            links: [
                { text: "Live Site <i class='fas fa-external-link-alt'></i>", url: "#", class: "btn btn-primary" },
                { text: "GitHub", url: "#", class: "btn btn-outline" }
            ]
        },
        "jarvis-ai": {
            title: "Jarvis Voice Assistant",
            img: "img/jarv.png",
            tags: ["Python", "PiperTTS", "Ollama", "GUI"],
            desc: "An artificial intelligence voice assistant that runs entirely locally on computer hardware without requiring an internet connection.<br><br><b>Technical Infrastructure:</b> PiperTTS is used for natural human voice synthesis and Ollama models for powerful language understanding capabilities. With the custom Graphical User Interface (GUI), you can monitor the assistant's status and execute commands.",
            links: [
                { text: "Source Code <i class='fab fa-github'></i>", url: "#", class: "btn btn-primary" }
            ]
        },
        "archiver-game": {
            title: "The Archiver Game",
            img: "img/tar2.png",
            tags: ["Unity 3D", "C#", "Game Design", "Simulation"],
            desc: "A simulation/puzzle game set in a dystopian, brutalist future where resources are depleted and mega-corporations have replaced governments.<br><br><b>Gameplay Loop:</b> The player starts as an archiver in the office of the ruling corporation and must complete a 10-day quota without errors. The core mechanic involves inspecting items given to you under high pressure, classifying them correctly, and forwarding them to the relevant transfer line.",
            links: [
                { text: "Gameplay Video <i class='fas fa-play'></i>", url: "#", class: "btn btn-primary" }
            ]
        },
        "image-downloader": {
            title: "High-Res Image Downloader",
            img: "img/ee.png",
            tags: ["JavaScript", "Browser Extension", "DOM Manipulation"],
            desc: "A practical browser extension project developed to streamline the user experience and simplify image collection.<br><br><b>Features:</b> Once activated, it injects a sleek download button in the top right corner of images on web pages. Utilizing DOM manipulation, it works seamlessly on 90% of websites, allowing you to save images directly to your device in their original, highest quality with a single click.",
            links: [
                { text: "Source Code <i class='fab fa-github'></i>", url: "#", class: "btn btn-primary" }
            ]
        },
        "csdle": {
            title: "CSdle - Daily CS2 Trivia",
            img: "img/csden.png",
            tags: ["HTML/CSS/JS", "Web Game", "eSports", "UI/UX"],
            desc: "An interactive daily puzzle website that brings popular 'DLE' (Wordle-like) mechanics to the Counter-Strike 2 (CS2) and eSports universe.<br><br><b>Features:</b> Users test their CS2 knowledge across different categories that refresh daily, such as map guesses (mapdle), eSports teams (teamdle), or weapon skins. With a dynamic hint system and a daily streak module, it's structured to bring players back to the site every day.",
            links: [
                { text: "Live Site <i class='fas fa-external-link-alt'></i>", url: "#", class: "btn btn-primary" },
                { text: "GitHub <i class='fab fa-github'></i>", url: "#", class: "btn btn-outline" }
            ]
        }
    },
    de: {
        "ps1-horror": {
            title: "PS1 Style Horror Game",
            img: "img/dw2.png",
            tags: ["Unity 3D", "C#", "Level Design", "Post-Processing"],
            desc: "Dieses Projekt ist ein atmosphärisches psychologisches Horrorspiel, das von PS1-Klassikern wie Resident Evil und Silent Hill inspiriert wurde.<br><br><b>Gameplay-Loop:</b> Basiert auf einem Erkundungssystem, das den Spieler ständig auf Trab hält, anspruchsvollen Umgebungsrätseln und einem extrem begrenzten Ressourcenmanagement. Ich habe nostalgische Low-Poly-Texturen mit modernen Unity-Beleuchtungs- und Nebeleffekten kombiniert, um ein einzigartiges klaustrophobisches Gefühl zu erzeugen. Gleichzeitig kann der Benutzer durch die außergewöhnliche Hintergrundgeschichte leicht in das Universum eintauchen und sich mit dem Charakter identifizieren.",
            links: [
                { text: "Gameplay-Video <i class='fas fa-play'></i>", url: "#", class: "btn btn-primary" },
                { text: "GitHub", url: "#", class: "btn btn-outline" }
            ]
        },
        "samurai-web": {
            title: "Samurai History Portal",
            img: "img/samuraibg.png",
            tags: ["HTML5", "CSS3", "JavaScript", "UI/UX Design"],
            desc: "Ein umfassendes Portal, entwickelt mit modernen Webtechnologien, präsentiert Nutzern interaktiv die Geschichte, Kultur und Prinzipien der japanischen Samurai in fünf Kategorien.<br><br><b>Funktionen:</b> Fünf Kategorien beschreiben den Weg der Samurai, ihren Einfluss auf Artefakte, legendäre Samurai, historische Ereignisse, Kultur und den Geist der Samurai. Ein vollständig responsives, auf dunkles Design abgestimmtes und benutzerfreundliches Navigationssystem wurde entwickelt. Jede Kategorie enthält erläuternde Informationen.",
            links: [
                { text: "Live-Seite <i class='fas fa-external-link-alt'></i>", url: "#", class: "btn btn-primary" },
                { text: "GitHub", url: "#", class: "btn btn-outline" }
            ]
        },
        "jarvis-ai": {
            title: "Jarvis Voice Assistant",
            img: "img/jarv.png",
            tags: ["Python", "PiperTTS", "Ollama", "GUI"],
            desc: "Ein KI-Sprachassistent, der komplett lokal auf der Computerhardware läuft, ohne eine Internetverbindung zu benötigen.<br><br><b>Technische Infrastruktur:</b> PiperTTS wird für die natürliche menschliche Sprachsynthese und Ollama-Modelle für leistungsstarke Sprachverständnisfähigkeiten verwendet. Über die speziell entwickelte grafische Benutzeroberfläche (GUI) können Sie den Status des Assistenten überwachen und Befehle ausführen.",
            links: [
                { text: "Quellcode <i class='fab fa-github'></i>", url: "#", class: "btn btn-primary" }
            ]
        },
        "archiver-game": {
            title: "The Archiver Game",
            img: "img/tar2.png",
            tags: ["Unity 3D", "C#", "Game Design", "Simulation"],
            desc: "Ein Simulations-/Rätselspiel in einer dystopischen, brutalistischen Zukunft, in der Ressourcen erschöpft sind und Megakonzerne die Regierungen abgelöst haben.<br><br><b>Gameplay-Loop:</b> Der Spieler beginnt als Archivar im Büro des herrschenden Konzerns und muss ein 10-Tage-Pensum fehlerfrei erfüllen. Die Kernmechanik besteht darin, eingehende Gegenstände unter hohem Zeitdruck detailliert zu untersuchen, richtig zu klassifizieren und an die entsprechende Transferlinie weiterzuleiten.",
            links: [
                { text: "Gameplay-Video <i class='fas fa-play'></i>", url: "#", class: "btn btn-primary" }
            ]
        },
        "image-downloader": {
            title: "High-Res Image Downloader",
            img: "img/ee.png",
            tags: ["JavaScript", "Browser Extension", "DOM Manipulation"],
            desc: "Ein praktisches Browser-Erweiterungsprojekt (Extension), das die Benutzererfahrung optimiert und das Sammeln von Bildern vereinfacht.<br><br><b>Eigenschaften:</b> Wenn aktiviert, wird ein eleganter Download-Button in der oberen rechten Ecke von Bildern auf Webseiten eingefügt. Dank DOM-Manipulation funktioniert es auf 90 % der Websites reibungslos und ermöglicht es, Bilder mit einem Klick in ihrer ursprünglichen und höchsten Qualität direkt auf dem Gerät zu speichern.",
            links: [
                { text: "Quellcode <i class='fab fa-github'></i>", url: "#", class: "btn btn-primary" }
            ]
        },
        "csdle": {
            title: "CSdle - Daily CS2 Trivia",
            img: "img/csde.png",
            tags: ["HTML/CSS/JS", "Web Game", "eSports", "UI/UX"],
            desc: "Eine interaktive tägliche Rätsel-Website, die die beliebte 'DLE'-Mechanik (ähnlich wie Wordle) in das Universum von Counter-Strike 2 (CS2) und den E-Sport überträgt.<br><br><b>Eigenschaften:</b> Benutzer testen täglich ihr CS2-Wissen in verschiedenen Kategorien wie Karten (Mapdle), E-Sports-Teams (Teamdle) oder Waffen-Skins. Mit einem dynamischen Hinweissystem und einem Modul für tägliche Siegesserien (Streaks) ist es so strukturiert, dass Spieler jeden Tag auf die Seite zurückkehren.",
            links: [
                { text: "Live-Seite <i class='fas fa-external-link-alt'></i>", url: "#", class: "btn btn-primary" },
                { text: "GitHub <i class='fab fa-github'></i>", url: "#", class: "btn btn-outline" }
            ]
        }
    }
};

const projectCards = document.querySelectorAll('.project-card');
const showcaseSection = document.getElementById('project-showcase');
const closeShowcaseBtn = document.getElementById('close-showcase');
let currentOpenProject = null; // Şu an açık olan projeyi takip etmek için

// Dinamik Değişecek Alanlar
const showTitle = document.getElementById('showcase-title');
const showImg = document.getElementById('showcase-img');
const showTags = document.getElementById('showcase-tags');
const showDesc = document.getElementById('showcase-desc');
const showLinks = document.getElementById('showcase-links');

// Showcase İçeriğini Doldurma Fonksiyonu
function updateShowcase(projectId) {
    const data = showcaseData[currentLanguage][projectId]; // Seçili dile göre veriyi çek

    if (data) {
        showTitle.innerHTML = data.title;
        showImg.src = data.img;
        showDesc.innerHTML = data.desc; 

        showTags.innerHTML = '';
        data.tags.forEach(tag => {
            showTags.innerHTML += `<span>${tag}</span>`;
        });

        showLinks.innerHTML = '';
        /* data.links.forEach(link => {
            showLinks.innerHTML += `<a href="${link.url}" class="${link.class}" target="_blank">${link.text}</a>`;
        }); */
    }
}

// Proje Kartlarına Tıklama Olayı
projectCards.forEach(card => {
    card.addEventListener('click', function() {
        const projectId = this.getAttribute('data-project');
        currentOpenProject = projectId; // Açılan projeyi kaydet
        
        updateShowcase(projectId); // Verileri doldur

        showcaseSection.classList.add('active');
        
        setTimeout(() => {
            showcaseSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    });
});

// Showcase Kapatma
closeShowcaseBtn.addEventListener('click', () => {
    showcaseSection.classList.remove('active');
    currentOpenProject = null;
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth', block: 'start' });
});