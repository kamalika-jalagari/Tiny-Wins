function toggleMode() {
    document.body.classList.toggle("dark");
}

function saveWin() {
    let input = document.getElementById("winInput");
    let msg = document.getElementById("msg");
    let win = input.value.trim();

    if (win === "") {
        msg.innerText = "Please enter a tiny win!";
        msg.style.color = "red";
        return;
    }

    let wins = JSON.parse(localStorage.getItem("wins")) || [];
    wins.push({ text: win, time: new Date().toLocaleString() });
    localStorage.setItem("wins", JSON.stringify(wins));

    msg.innerText = "🌱 Tiny win saved!";
    msg.style.color = "green";
    input.value = "";
}

function loadWins() {
    let list = document.getElementById("winList");
    let counter = document.getElementById("counter");
    let wins = JSON.parse(localStorage.getItem("wins")) || [];

    list.innerHTML = "";
    let i = 0;

    wins.forEach(w => {
        let li = document.createElement("li");
        li.innerHTML = `✔ ${w.text}<br><small>${w.time}</small>`;
        list.appendChild(li);
    });

    let count = wins.length;
    let c = 0;
    let interval = setInterval(() => {
        counter.innerText = "🌱 Total Wins: " + c;
        if (c >= count) clearInterval(interval);
        c++;
    }, 80);
}

function showMessage() {
    let messages = [
        "🌱 You are doing better than you think.",
        "✨ Tiny wins build strong lives.",
        "💚 Showing up matters.",
        "🌼 Progress over perfection."
    ];
    document.getElementById("reflectionText").innerText =
        messages[Math.floor(Math.random() * messages.length)];
}

let text = document.getElementById("breathText");
let state = true;

setInterval(() => {
    if (text) {
        text.innerText = state ? "Exhale…" : "Inhale…";
        state = !state;
    }
}, 3000);
