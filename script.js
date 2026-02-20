// Stars
const starsEl = document.getElementById("stars");
for (let i = 0; i < 120; i++) {
    const s = document.createElement("div");
    s.className = "star";
    const sz = Math.random() * 2 + 0.5;
    s.style.cssText = `width:${sz}px;height:${sz}px;top:${Math.random() * 100}%;left:${Math.random() * 100}%;--d:${(Math.random() * 4 + 2).toFixed(1)}s;--dl:${(Math.random() * 5).toFixed(1)}s`;
    starsEl.appendChild(s);
}

// Particles
const pEl = document.getElementById("particles");
for (let i = 0; i < 18; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.cssText = `left:${Math.random() * 100}%;--pd:${(Math.random() * 10 + 8).toFixed(1)}s;--pdl:-${(Math.random() * 10).toFixed(1)}s;--px:${(Math.random() * 60 - 30).toFixed(0)}px`;
    pEl.appendChild(p);
}

// Countdown
function tick() {
    const target = new Date("2026-02-28T00:00:00");
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) return;
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    document.getElementById("d").textContent = String(days).padStart(2, "0");
    document.getElementById("h").textContent = String(hours).padStart(2, "0");
    document.getElementById("m").textContent = String(mins).padStart(2, "0");
    document.getElementById("s").textContent = String(secs).padStart(2, "0");
}
tick(); setInterval(tick, 1000);

// Share
function share() {
    const msg = " رمضان كريم! تقبّل الله طاعتكم وصيامكم وقيامكم، وجعله شهراً مليئاً بالخير والبركات \n\nرمضان مبارك عليكم وعلى أهلكم ";
    const waUrl = "https://wa.me/?text=" + encodeURIComponent(msg);
    window.open(waUrl, "_blank");
}