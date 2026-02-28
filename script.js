const quotes = [
"Believe in yourself 💫",
"Dream big and stay kind 🌈",
"Small steps lead to big success 🚶‍♀️",
"You are capable of amazing things ✨",
"Stay positive and strong 💪",
"Make today beautiful 🌸",
"Consistency creates success 🔥",
"Progress over perfection 🌱",
"Keep shining ⭐",
"Focus and never give up 🎯",
"Create your own happiness 😊",
"Work hard, stay humble 🙌",
"You got this 🚀",
"Trust the process 🌊",
"Be fearless 🦋",
"Stay curious 📚",
"Smile more 😄",
"Growth takes time ⏳",
"Keep moving forward ➡️",
"Success starts today 🌟",
"Dream. Plan. Do. ✅",
"Energy flows where focus goes ⚡",
"Believe and achieve 🏆",
"Choose happiness 🌼",
"Start now ⏰",
"Be unstoppable 🔥",
"Stay motivated 💥",
"Think positive 🌞",
"Make it happen 🎉",
"Never quit 💯",
"Rise and shine ☀️",
"Stay inspired 🎨",
"Be proud of yourself 💖",
"Chase your dreams 🌙",
"Enjoy the journey 🚗",
"Stay focused 📌",
"Confidence wins 👑",
"Keep learning 📖",
"Shine bright 💎",
"Stay strong 🌺",
"Keep growing 🌿",
"Do your best 👍",
"Stay calm 🧘",
"Find joy daily 🌻",
"Believe more ❤️",
"Stay fearless 🐯",
"Move forward 🚀",
"Be amazing 🌟",
"Smile always 😁",
"Positive vibes only ✌️",
"Stay determined 🧭",
"Dream bigger 🌠",
"Love what you do 💼",
"Create magic ✨",
"Keep improving 📈",
"Stay creative 🎭",
"Make memories 📸",
"Stay happy 🥰",
"Work smart 🧠",
"Be kind 💙",
"Stay hopeful 🌅",
"Live fully 🌍",
"Stay bold ⚡",
"Keep smiling 😊",
"Stay awesome 😎",
"Trust yourself 🌸",
"Stay radiant 🌺",
"Keep believing 💫",
"Enjoy today 🎈"
];

function newQuote() {
    const quoteText = document.getElementById("quote");

    quoteText.style.opacity = 0;

    setTimeout(() => {
        const random = Math.floor(Math.random() * quotes.length);
        quoteText.innerText = quotes[random];
        quoteText.style.opacity = 1;
    }, 200);
}

function copyQuote() {
    const text = document.getElementById("quote").innerText;
    navigator.clipboard.writeText(text);
    alert("Quote copied! 📋");
}

function toggleDark() {
    document.body.classList.toggle("dark");
}
