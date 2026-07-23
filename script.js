const languages = {
    en: "English",
    hi: "Hindi",
    fr: "French",
    es: "Spanish",
    de: "German",
    it: "Italian",
    pt: "Portuguese",
    ru: "Russian",
    zh: "Chinese",
    ja: "Japanese",
    ko: "Korean",
    ar: "Arabic",
    tr: "Turkish",
    nl: "Dutch",
    pl: "Polish",
    sv: "Swedish",
    da: "Danish",
    fi: "Finnish",
    cs: "Czech",
    el: "Greek",
    he: "Hebrew",
    th: "Thai",
    vi: "Vietnamese",
    id: "Indonesian",
    uk: "Ukrainian"
};

const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");

for (let code in languages) {

    sourceLang.innerHTML +=
        `<option value="${code}">${languages[code]}</option>`;

    targetLang.innerHTML +=
        `<option value="${code}">${languages[code]}</option>`;
}

sourceLang.value = "en";
targetLang.value = "hi";

document.getElementById("inputText")
.addEventListener("input", function () {

    document.getElementById("charCount")
    .textContent =
    "Characters: " + this.value.length;

});

document.getElementById("swapBtn")
.addEventListener("click", () => {

    let temp = sourceLang.value;

    sourceLang.value = targetLang.value;

    targetLang.value = temp;

});

async function translateText() {

    const text =
        document.getElementById("inputText").value.trim();

    if (!text) {

        alert("Please enter text.");
        return;
    }

    try {

        const response = await fetch(
            "https://libretranslate.de/translate",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    q: text,
                    source: sourceLang.value,
                    target: targetLang.value,
                    format: "text"
                })
            }
        );

        const data = await response.json();

        document.getElementById("outputText").value =
            data.translatedText;

    } catch (error) {

        console.error(error);

        alert("Translation service unavailable.");
    }
}

function copyText() {

    const output =
        document.getElementById("outputText");

    navigator.clipboard.writeText(output.value);

    alert("Copied successfully!");
}

function speakText() {

    const text =
        document.getElementById("outputText").value;

    if (!text) {
        alert("Nothing to speak.");
        return;
    }

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang =
        targetLang.value;

    speechSynthesis.speak(speech);
}