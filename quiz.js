const answers = {
    soru1: "D",
    soru2: "D",
    soru3: "A",
    soru4: "D",
    soru5: "C",
    soru6: "B",
    soru7: "C",
    soru8: "B",
    soru9: "A",
    soru10: "D",
    soru11: "A",
    soru12: "C",
    soru13: "D",
    soru14: "D"
};

const totalQuestions = Object.keys(answers).length;

const form = document.getElementById("quizForm");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const resultCard = document.getElementById("resultCard");
const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const scoreElement = document.getElementById("score");
const resultMessage = document.getElementById("resultMessage");
const resultBar = document.getElementById("resultBar");


/* =========================================
   İLERLEME ÇUBUĞU
========================================= */

function updateProgress() {

    let answered = 0;

    Object.keys(answers).forEach(function(name) {

        const selected = form.querySelector(
            `input[name="${name}"]:checked`
        );

        if (selected) {
            answered++;
        }

    });

    const percentage =
        (answered / totalQuestions) * 100;

    progressBar.style.width = percentage + "%";

    progressText.textContent =
        `${answered} / ${totalQuestions} cevaplandı`;
}


/* =========================================
   TESTİ HESAPLA
========================================= */

function calculateResult() {

    let score = 0;
    let answered = 0;

    Object.entries(answers).forEach(
        function([name, correctAnswer]) {

            const selected =
                form.querySelector(
                    `input[name="${name}"]:checked`
                );

            const questionCard =
                selected?.closest(".question-card");

            if (!questionCard) {
                return;
            }

            answered++;

            // Önce eski sonucu temizle
            questionCard.classList.remove(
                "correct",
                "wrong"
            );


            // Cevap doğruysa
            if (selected.value === correctAnswer) {

                score++;

                questionCard.classList.add(
                    "correct"
                );

            }

            // Cevap yanlışsa
            else {

                questionCard.classList.add(
                    "wrong"
                );

            }

        }
    );


    /* =========================================
       EKSİK SORU VARSA
    ========================================= */

    if (answered < totalQuestions) {

        resultCard.classList.remove("hidden");

        resultIcon.textContent = "⚠️";

        resultTitle.textContent =
            "Test tamamlanmadı";

        scoreElement.textContent =
            `${answered} / ${totalQuestions}`;

        resultMessage.textContent =
            `${totalQuestions - answered} soruyu henüz cevaplamadın. Önce tüm soruları işaretle.`;

        resultBar.style.width =
            `${(answered / totalQuestions) * 100}%`;

        resultCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        return;
    }


    /* =========================================
       YÜZDE HESAPLA
    ========================================= */

    const percentage =
        Math.round(
            (score / totalQuestions) * 100
        );


    /* =========================================
       SONUÇ MESAJI
    ========================================= */

    if (score >= 13) {

        resultIcon.textContent = "🏆";

        resultTitle.textContent =
            "Mükemmel!";

        resultMessage.textContent =
            "Deniz kirliliği konusunda gerçekten güçlü bir sonuç.";

    }

    else if (score >= 10) {

        resultIcon.textContent = "🌊";

        resultTitle.textContent =
            "Çok iyi!";

        resultMessage.textContent =
            "Temel konulara oldukça hâkimsin.";

    }

    else if (score >= 7) {

        resultIcon.textContent = "🐠";

        resultTitle.textContent =
            "İyi gidiyorsun!";

        resultMessage.textContent =
            "Birkaç konuyu tekrar ederek skorunu yükseltebilirsin.";

    }

    else {

        resultIcon.textContent = "📚";

        resultTitle.textContent =
            "Tekrar zamanı!";

        resultMessage.textContent =
            "Projenin diğer sayfalarına göz atıp tekrar deneyebilirsin.";

    }


    /* =========================================
       SONUCU GÖSTER
    ========================================= */

    scoreElement.textContent =
        `${score} / ${totalQuestions}`;

    resultBar.style.width =
        percentage + "%";

    resultCard.classList.remove("hidden");


    resultCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* =========================================
   TESTİ SIFIRLA
========================================= */

function resetQuiz() {

    form.reset();


    // Doğru/yanlış renklerini temizle

    document
        .querySelectorAll(".question-card")
        .forEach(function(card) {

            card.classList.remove(
                "correct",
                "wrong"
            );

        });


    // Sonuç kartını gizle

    resultCard.classList.add("hidden");


    // İlerlemeyi sıfırla

    updateProgress();


    // Sayfanın başına dön

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


/* =========================================
   EVENTLER
========================================= */

// Bir cevap seçildiğinde ilerlemeyi güncelle

form.addEventListener(
    "change",
    updateProgress
);


// Sonucu hesapla butonu

document
    .getElementById("checkAll")
    .addEventListener(
        "click",
        calculateResult
    );


// Yeniden başlat butonu

document
    .getElementById("resetQuiz")
    .addEventListener(
        "click",
        resetQuiz
    );


/* =========================================
   SAYFA AÇILDIĞINDA
========================================= */

updateProgress();