// ================================
// SAYFA HAZIR OLDUĞUNDA
// ================================

document.addEventListener("DOMContentLoaded", function () {

    // ================================
    // SAYFA YÜKLEME
    // ================================

    document.body.classList.add("loaded");


    // ================================
    // GÜNCEL YIL
    // ================================

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    // ================================
    // SAAT
    // ================================

    function saatGoster() {

        const simdi = new Date();

        const saat = simdi
            .getHours()
            .toString()
            .padStart(2, "0");

        const dakika = simdi
            .getMinutes()
            .toString()
            .padStart(2, "0");

        const saniye = simdi
            .getSeconds()
            .toString()
            .padStart(2, "0");

        const saatElement =
            document.getElementById("saat");

        if (saatElement) {
            saatElement.textContent =
                saat + ":" + dakika + ":" + saniye;
        }
    }


    // ========================================
// SAAT
// ========================================

function saatGoster() {

    const simdi = new Date();

    const saat = simdi
        .getHours()
        .toString()
        .padStart(2, "0");

    const dakika = simdi
        .getMinutes()
        .toString()
        .padStart(2, "0");

    const saniye = simdi
        .getSeconds()
        .toString()
        .padStart(2, "0");

    const saatElement = document.getElementById("saat");

    if (saatElement) {
        saatElement.textContent =
            `${saat}:${dakika}:${saniye}`;
    }
}

saatGoster();

setInterval(saatGoster, 1000);


// ========================================
// İZMİR SICAKLIK API
// ========================================

async function sicaklikGoster() {

    const sicaklikElement =
        document.getElementById("sicaklik");

    if (!sicaklikElement) {
        return;
    }

    try {

        sicaklikElement.textContent =
            "Yükleniyor...";

        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=38.4237&longitude=27.1428&current=temperature_2m&timezone=Europe%2FIstanbul"
        );

        if (!response.ok) {
            throw new Error(
                "Hava durumu API'sine bağlanılamadı."
            );
        }

        const data = await response.json();

        const sicaklik =
            data.current.temperature_2m;

        const birim =
            data.current_units.temperature_2m;

        sicaklikElement.textContent =
            `${sicaklik}${birim}`;

    } catch (error) {

        console.error(
            "Sıcaklık alınamadı:",
            error
        );

        sicaklikElement.textContent =
            "Alınamadı";
    }
}

sicaklikGoster();
    // Saati hemen göster
    saatGoster();

    // Her saniye güncelle
    setInterval(saatGoster, 1000);

async function sicaklikGoster() {

    const sicaklikElement =
        document.getElementById("sicaklik");

    try {

        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=38.4237&longitude=27.1428&current=temperature_2m&timezone=Europe%2FIstanbul"
        );

        if (!response.ok) {
            throw new Error("Hava durumu alınamadı.");
        }

        const data = await response.json();

        const sicaklik =
            data.current.temperature_2m;

        const birim =
            data.current_units.temperature_2m;

        sicaklikElement.textContent =
            `${sicaklik}${birim}`;

    } catch (error) {

        console.error(
            "Sıcaklık alınırken hata:",
            error
        );

        sicaklikElement.textContent =
            "Alınamadı";
    }
}

sicaklikGoster();
    // ================================
    // YUKARI ÇIK BUTONU
    // ================================

    const topButton =
        document.getElementById("topButton");

    if (topButton) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {
                topButton.classList.add("show");
            } else {
                topButton.classList.remove("show");
            }

        });


        topButton.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});