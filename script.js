const EMAIL = "gabyzaaanaa@gmail.com";
const I = "assets/images/";

const D = [
    ["tvtower", "Berlin TV Tower", "Berlin", "Berlin TV Tower.jpg", "Menara televisi tertinggi di Jerman dengan tinggi 368 meter dan dek observasi dengan pemandangan panorama kota Berlin 360 derajat.", "Mei - September", "Alexanderplatz, Berlin", "Restoran berputar di ketinggian", "€20,00 - €30,00", "09.00 - 23.00", "U-Bahn & S-Bahn Alexanderplatz", "4,6/5", "Dari ketinggian 368 meter, seluruh Berlin terbentang di bawah kaki Anda."],
    ["koln", "Köln Dom", "Cologne", "koln dom.jpg", "Katedral Gotik megah yang selesai dibangun setelah lebih dari 600 tahun dan menjadi Situs Warisan Dunia UNESCO.", "April - Oktober", "Domkloster, Cologne", "Menara selatan dengan 533 anak tangga", "Gratis (menara €6,00)", "06.30 - 19.30", "Tepat di sebelah Stasiun Köln Hbf", "4,8/5", "Enam abad pembangunan melahirkan mahakarya Gotik yang menjulang ke langit."],
    ["neuschwanstein", "Neuschwanstein Castle", "Bavaria", "neuch1.jpg", "Kastil dongeng di atas bukit yang menjadi inspirasi kastil film-film klasik, dikelilingi pegunungan Alpen yang memukau.", "Mei - Oktober", "Schwangau, Bavaria", "Pemandangan dari Jembatan Marienbrücke", "€17,50 - €20,00", "09.00 - 18.00", "Kereta ke Füssen lalu bus", "4,9/5", "Desa tradisional Bavaria yang tenang, wajib dikunjungi saat berlibur ke Jerman."],
    ["brandenburg", "Brandenburg Gate", "Berlin", "Brandenburg Castle.jpg", "Gerbang neoklasik ikonik yang menjadi simbol persatuan dan sejarah Jerman, indah terutama saat malam hari.", "Sepanjang tahun", "Pariser Platz, Berlin", "Patung Quadriga di puncak gerbang", "Gratis", "Buka 24 jam", "S-Bahn & U-Bahn Brandenburger Tor", "4,8/5", "Simbol persatuan yang berdiri megah di jantung kota Berlin."],
    ["reichstag", "Reichstagsgebäude", "Berlin", "reich.jpg", "Gedung parlemen Jerman dengan kubah kaca modern yang bisa dinaiki untuk melihat panorama kota Berlin.", "April - Oktober", "Platz der Republik, Berlin", "Kubah kaca karya Norman Foster", "Gratis (daftar online)", "08.00 - 24.00", "Bus & S-Bahn Bundestag", "4,7/5", "Sejarah dan arsitektur modern bertemu di bawah satu kubah kaca."],
    ["marienplatz", "Marienplatz", "Munich", "marienplatz.jpg", "Alun-alun pusat kota Munich dengan Balai Kota bergaya Gotik dan pertunjukan jam Glockenspiel yang terkenal.", "November - Desember", "Marienplatz, Munich", "Glockenspiel dan pasar Natal", "Gratis", "Buka 24 jam", "U-Bahn & S-Bahn Marienplatz", "4,7/5", "Jantung kota Munich yang ramai dan penuh pesona sepanjang musim."],
    ["portanigra", "Porta Nigra", "Trier", "Porta Nigra.jpg", "Gerbang kota Romawi kuno yang masih berdiri kokoh dan merupakan Situs Warisan Dunia UNESCO tertua di Jerman utara.", "April - September", "Simeonstraße, Trier", "Gerbang Romawi abad ke-2", "€6,00", "09.00 - 17.00", "10 menit jalan dari Stasiun Trier Hbf", "4,6/5", "Jejak kejayaan Romawi yang bertahan hampir dua ribu tahun."],
    ["frauenkirche", "Frauenkirche", "Dresden", "frauenkirche.jpg", "Gereja Barok dengan kubah batu raksasa yang dibangun kembali dengan indah setelah hancur pada Perang Dunia II.", "Mei - September", "Neumarkt, Dresden", "Kubah batu dengan pemandangan kota", "Gratis (kubah €10,00)", "10.00 - 18.00", "Tram ke Altmarkt", "4,8/5", "Dibangun kembali dari reruntuhan, kini menjadi simbol perdamaian."],
    ["eibsee", "Eibsee", "Bayern", "eibsee.jpg", "Danau jernih di kaki Gunung Zugspitze dengan air sebening kristal dan pemandangan pegunungan Alpen yang menakjubkan.", "Juni - September", "Grainau, Bayern", "Jalur jalan santai mengelilingi danau", "Gratis", "Buka 24 jam", "Kereta ke Garmisch lalu bus", "4,9/5", "Air sejernih kaca dengan latar pegunungan Alpen yang megah."],
    ["rothenburg", "Rothenburg", "Bavaria", "rothernburg.jpg", "Kota abad pertengahan yang terawat sempurna dengan rumah-rumah berbingkai kayu dan tembok kota yang bisa dijelajahi.", "April - Desember", "Rothenburg ob der Tauber", "Berjalan di atas tembok kota", "Gratis", "Buka 24 jam", "Kereta dari Steinach", "4,8/5", "Seperti melangkah masuk ke dalam buku dongeng abad pertengahan."]
].map(a => Object.fromEntries(
    ["id", "n", "c", "img", "d", "t", "l", "h", "tk", "hr", "ac", "r", "q"].map((k, i) => [k, a[i]])
));

const $ = s => document.querySelector(s);
const page = document.body.dataset.page;

function toast(message, success = true) {
    const element = $("#toast");

    if (!element) return;

    element.textContent = message;
    element.className = "show " + (success ? "ok" : "err");

    clearTimeout(element.hideTimer);

    element.hideTimer = setTimeout(() => {
        element.className = "";
    }, 4000);
}

const active = p => page === p ? ' class="on"' : "";

if ($("#nav")) {
    $("#nav").innerHTML = `
        <nav class="nav">
            <a class="logo" href="index.html">
                <i class="fa-solid fa-landmark"></i>
                <span>
                    <b>Germany</b>
                    <small>Ticket &amp; Explore</small>
                </span>
            </a>

            <div class="links">
                <a href="index.html"${active("home")}>Home</a>
                <a href="destinasi.html"${active("dest")}>Destinasi</a>
                <a href="tentang.html"${active("about")}>Tentang Jerman</a>
                <a href="tentang.html#kontak">Kontak</a>
            </div>

            <a class="btn sm" href="destinasi.html">
                Plan your Ticket
                <i class="fa-solid fa-arrow-right-long"></i>
            </a>
        </nav>
    `;
}

if ($("#foot")) {
    $("#foot").innerHTML = `
        <footer>
            <div class="fg">
                <div>
                    <div class="flogo">
                        <i class="fa-solid fa-landmark"></i> Travelia
                    </div>

                    <p>Explore Germany &nbsp;• Discover More</p>

                    <form class="nl" id="nl">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <input type="email" placeholder="Email Anda" required>
                        <button type="submit">
                            <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </form>
                </div>

                <div class="footer-links">
                    <h4>Quick Links</h4>
                    <a href="index.html">Home</a>
                    <a href="destinasi.html">Destinasi</a>
                    <a href="tentang.html">Tentang Jerman</a>
                    <a href="tentang.html#kontak">Kontak</a>
                </div>

                <div>
                    <h4>Contact Us</h4>
                    <p><i class="fa-regular fa-envelope"></i> hello@travelia.com</p>
                    <p><i class="fa-solid fa-phone"></i> +1 234 567 890</p>
                    <p><i class="fa-solid fa-location-dot"></i> Solo, Surakarta</p>
                </div>

                <div>
                    <h4>Follow Us</h4>
                    <div class="soc">
                        <a href="https://www.instagram.com/nnniaww.mtcc?avpt=dHc4dmhwdW5ldXJv" target="_blank" rel="noopener">
                            <i class="fa-brands fa-instagram"></i>
                        </a>
                        <a href="https://facebook.com/share/1DNW" target="_blank" rel="noopener">
                            <i class="fa-brands fa-facebook"></i>
                        </a>
                        <a href="https://youtube.com/@gabyzaaanaa?si=vE07yXGSQnc4Qa2V" target="_blank" rel="noopener">
                            <i class="fa-brands fa-youtube"></i>
                        </a>
                    </div>
                </div>
            </div>

            <div class="copy">
                <span>©2026 Travelia. All rights reserved.</span>
                <span>Explore. Travel. Experience.</span>
            </div>
        </footer>
    `;
}

if ($("#nl")) {
    $("#nl").addEventListener("submit", e => {
        e.preventDefault();

        const email = e.target.querySelector("input").value;
        const subject = encodeURIComponent("Berlangganan informasi Germany Travel");
        const body = encodeURIComponent("Saya ingin menerima informasi wisata. Email saya: " + email);

        window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

        toast("Aplikasi email sedang dibuka.");
        e.target.reset();
    });
}

const card = d => `
    <a class="card" href="destinasi.html?id=${d.id}">
        <img src="${I + d.img}" alt="${d.n}">
        <div class="cb">
            <b>${d.n}</b>
            <span>
                <i class="fa-solid fa-location-dot"></i>
                ${d.c}
            </span>
            <i class="go fa-solid fa-arrow-right-long"></i>
        </div>
    </a>
`;

if ($("#grid")) {
    $("#grid").innerHTML = D.map(card).join("");
}

if ($("#dest")) {
    let current = D.findIndex(
        d => d.id === new URLSearchParams(location.search).get("id")
    );

    if (current < 0) current = 0;

    const mainImage = $("#mainImage");
    const description = $("#destinationDescription");
    const aboutFeatures = $("#aboutFeatures");
    const mapsLink = $("#mapsLink");
    const thumbnails = $("#thumbnailContainer");

    function renderDestination() {
        const d = D[current];

        mainImage.src = I + d.img;
        mainImage.alt = d.n;

        description.textContent = d.d;

        aboutFeatures.innerHTML = [
            ["fa-calendar-days", "Waktu Terbaik Berkunjung", d.t],
            ["fa-location-dot", "Lokasi", d.l],
            ["fa-star", "Daya Tarik", d.h]
        ].map(item => `
            <div class="about-feature">
                <div class="about-icon">
                    <i class="fa-solid ${item[0]}"></i>
                </div>
                <div class="about-feature-text">
                    <b>${item[1]}</b>
                    <span>${item[2]}</span>
                </div>
            </div>
        `).join("");

        mapsLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d.n + " " + d.l)}`;

        const thumbnailIndexes = [
            current,
            (current + 1) % D.length,
            (current + 2) % D.length
        ];

        thumbnails.innerHTML = thumbnailIndexes.map(i => `
            <img
                src="${I + D[i].img}"
                alt="${D[i].n}"
                data-index="${i}"
                class="${i === current ? "active" : ""}"
                tabindex="0"
                role="button"
                aria-label="Pilih ${D[i].n}"
                aria-pressed="${i === current}"
            >
        `).join("");

        $("#info").innerHTML = [
            ["fa-ticket", "Tiket Masuk", d.tk],
            ["fa-clock", "Jam Operasional", d.hr],
            ["fa-bus", "Akses", d.ac],
            ["fa-star", "Rating", d.r]
        ].map(item => `
            <div class="ic">
                <i class="fa-solid ${item[0]}"></i>
                <b>${item[1]}</b>
                <small>${item[2]}</small>
            </div>
        `).join("");

        const url = new URL(window.location.href);
        url.searchParams.set("id", d.id);
        window.history.replaceState({}, "", url);
    }

    function changeDestination(step) {
        current = (current + step + D.length) % D.length;
        renderDestination();
    }

    $("#prevBtn").addEventListener("click", () => {
        changeDestination(-1);
    });

    $("#nextBtn").addEventListener("click", () => {
        changeDestination(1);
    });

    thumbnails.addEventListener("click", e => {
        const image = e.target.closest("img[data-index]");

        if (!image) return;

        current = Number(image.dataset.index);
        renderDestination();
    });

    thumbnails.addEventListener("keydown", e => {
        const image = e.target.closest("img[data-index]");

        if (!image) return;

        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            current = Number(image.dataset.index);
            renderDestination();
        }
    });

    renderDestination();
}

const SERVICE_ID = "service_5m5cplm";
const TEMPLATE_ID = "template_spgedv3";
const PUBLIC_KEY = "eSaqdXGP_MVLFZmeh";

if (typeof emailjs !== "undefined") {
    emailjs.init({
        publicKey: PUBLIC_KEY
    });
}

const cf = $("#cf");

if (cf) {
    cf.addEventListener("submit", async e => {
        e.preventDefault();

        if (!cf.reportValidity()) return;

        const honeypot = cf.querySelector('[name="_honey"]');

        if (honeypot && honeypot.value) return;

        if (typeof emailjs === "undefined") {
            toast("EmailJS belum berhasil dimuat.", false);
            return;
        }

        const button = cf.querySelector('button[type="submit"]') || cf.querySelector("button");

        const originalText = button ? button.innerHTML : "";

        if (button) {
            button.disabled = true;
            button.innerHTML = "Mengirim...";
        }

        toast("Pesan sedang dikirim.");

        try {
            await emailjs.sendForm(
                SERVICE_ID,
                TEMPLATE_ID,
                cf
            );

            toast("Pesan berhasil terkirim!");

            cf.reset();

        } catch (error) {
            console.error("EmailJS Error:", error);

            toast("Pesan gagal terkirim. Silakan coba kembali.", false);

        } finally {
            if (button) {
                button.disabled = false;
                button.innerHTML = originalText;
            }
        }
    });
}