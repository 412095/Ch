// 1. 資料層：定義多國語言的 Hello World 及其對應程式碼
const langData = {
    "zh-TW": {
        greeting: "你好，世界！",
        code: `console.log("你好，世界！");`,
        voiceLang: "zh-TW"
    },
    "en-US": {
        greeting: "Hello, World!",
        code: `console.log("Hello, World!");`,
        voiceLang: "en-US"
    },
    "ja-JP": {
        greeting: "こんにちは、世界！",
        code: `console.log("こんにちは、世界！");`,
        voiceLang: "ja-JP"
    },
    "ko-KR": {
        greeting: "안녕하세요, 세계!",
        code: `console.log("안녕하세요, 세계!");`,
        voiceLang: "ko-KR"
    },
    "fr-FR": {
        greeting: "Bonjour le monde !",
        code: `console.log("Bonjour le monde !");`,
        voiceLang: "fr-FR"
    },
    "es-ES": {
        greeting: "¡Hola Mundo!",
        code: `console.log("¡Hola Mundo!");`,
        voiceLang: "es-ES"
    }
};

// 2. DOM 元素選取
const outputText = document.getElementById('output-text');
const codeDisplay = document.getElementById('code-snippet');
const langSelect = document.getElementById('lang-select');
const runBtn = document.getElementById('run-btn');
const copyBtn = document.getElementById('copy-btn');
const mascotEye = document.querySelectorAll('.eye');

// 3. 核心功能：打字機效果
function typeWriter(text, element, speed = 50) {
    element.innerHTML = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// 4. 核心功能：語音合成 (讓程式說話)
function speak(text, lang) {
    if ('speechSynthesis' in window) {
        // 停止之前的發音
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = 1; // 語速
        utterance.pitch = 1.2; // 提高音調比較可愛

        // 當開始說話時，改變眼睛顏色模擬運算
        utterance.onstart = () => {
            mascotEye.forEach(eye => eye.setAttribute('fill', '#ff5f56'));
        };
        // 結束時變回原色
        utterance.onend = () => {
            mascotEye.forEach(eye => eye.setAttribute('fill', '#00ffcc'));
        };

        window.speechSynthesis.speak(utterance);
    } else {
        console.log("瀏覽器不支援語音合成");
    }
}

// 5. 事件處理
runBtn.addEventListener('click', () => {
    const selected = langSelect.value;
    const data = langData[selected];

    // 更新程式碼區塊 (無動畫)
    codeDisplay.textContent = data.code;

    // 執行打字效果
    typeWriter(data.greeting, outputText);

    // 執行語音
    speak(data.greeting, data.voiceLang);
});

copyBtn.addEventListener('click', () => {
    const code = codeDisplay.textContent;
    navigator.clipboard.writeText(code).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = "已複製！ (Copied!)";
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    });
});

// 初始化：預設執行一次繁體中文
document.addEventListener('DOMContentLoaded', () => {
    // 稍微延遲讓介面先載入
    setTimeout(() => {
        codeDisplay.textContent = langData["zh-TW"].code;
        typeWriter("準備好探索世界了嗎？", outputText);
    }, 500);
});