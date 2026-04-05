// Speakers Data
const speakers = [
    { name: "Elon", topic: "AI Future", time: "10 AM" },
    { name: "Sundar", topic: "Cloud Tech", time: "12 PM" },
    { name: "Ada", topic: "Cyber Security", time: "2 PM" }
];

// Create Cards
const container = document.getElementById("speakers");

speakers.forEach(s => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <h3>${s.name}</h3>
        <p>${s.topic}</p>
        <p>${s.time}</p>
    `;
    container.appendChild(card);
});

// Tabs
function showTab(id) {
    document.querySelectorAll(".tab").forEach(t => t.style.display = "none");
    document.getElementById(id).style.display = "block";

    sessionStorage.setItem("tab", id);
}

// Load saved tab
window.onload = () => {
    let tab = sessionStorage.getItem("tab") || "day1";
    showTab(tab);

    let user = sessionStorage.getItem("user");
    if(user) alert("Welcome " + user);
};

// Countdown
const eventDate = new Date("April 10, 2026 10:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const gap = eventDate - now;

    const d = Math.floor(gap / (1000*60*60*24));
    const h = Math.floor((gap % (1000*60*60*24))/(1000*60*60));

    document.getElementById("countdown").innerText =
        `⏳ ${d} Days ${h} Hours Left`;
}, 1000);

// Modal
function openModal() {
    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// Save User
function saveUser() {
    let name = document.getElementById("name").value;
    sessionStorage.setItem("user", name);
    alert("Registered!");
    closeModal();
}