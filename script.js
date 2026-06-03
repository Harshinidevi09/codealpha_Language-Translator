// Translate Text

async function translateText() {

    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (!text.trim()) {
        alert("Please enter some text.");
        return;
    }

    try {

        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`
        );

        const data = await response.json();

        document.getElementById("outputText").value =
            data.responseData.translatedText;

    } catch (error) {

        console.error("Translation Error:", error);
        alert("Translation failed. Please try again.");

    }
}

// Copy Translated Text
function copyText() {

    const output = document.getElementById("outputText");

    if (!output.value) {
        alert("No translated text to copy.");
        return;
    }

    navigator.clipboard.writeText(output.value);

    alert("Copied!");
}

// Text-to-Speech
function speakText() {

    const text = document.getElementById("outputText").value;

    if (!text) {
        alert("No translated text available.");
        return;
    }

    const speech = new SpeechSynthesisUtterance(text);

    window.speechSynthesis.speak(speech);
}