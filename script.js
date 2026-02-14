const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const mensaje = document.getElementById("mensaje");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let smallHearts = [];
let notes = [];
let time = 0;

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const heartRadius = 240;

// 💙 FRASES
const phrases = [
"Te amo mi rey",
"Eres mi hombre perfecto",
"Eres mi fuerza",
"Mi vida hermosa",
"Mi protector",
"Mi guerrero",
"Contigo todo es mejor",
"Mi lugar seguro",
"Eres mi destino",
"Mi corazón late por ti",
"Eres mi orgullo",
"Mi hombre maravilloso",
"Mi felicidad eres tú",
"Eres mi sueño cumplido",
"Mi compañero eterno",
"Mi amor infinito",
"Mi todo",
"Eres mi universo",
"Mi razón de sonreír",
"Mi campeón",
"Mi cielo",
"Mi bendición",
"Mi hombre valiente",
"Mi inspiración",
"Mi amado",
"Mi príncipe",
"Mi guerrero fuerte",
"Mi persona favorita",
"Eres mi hogar",
"Mi alegría diaria"
];

// ❤️ FUNCIÓN CORAZÓN
function heart(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t)
              - 5 * Math.cos(2 * t)
              - 2 * Math.cos(3 * t)
              - Math.cos(4 * t));
    return { x, y };
}

// 💙 PARTÍCULAS MÁS RELLENAS
for (let i = 0; i < 7000; i++) {
    let t = Math.random() * Math.PI * 2;
    let r = Math.pow(Math.random(), 0.5);
    let pos = heart(t);

    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        targetX: centerX + pos.x * r * 18,
        targetY: centerY + pos.y * r * 18,
        size: Math.random() * 2 + 1
    });
}

// ❤️ CORAZONES ROJOS
for (let i = 0; i < 50; i++) {
    smallHearts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: 6 + Math.random() * 6,
        speedY: 0.5 + Math.random() * 1.2
    });
}

// 💌 300 NOTAS
for (let i = 0; i < 300; i++) {
    notes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        text: phrases[Math.floor(Math.random() * phrases.length)],
        speedY: 0.3 + Math.random() * 0.8
    });
}

function drawSmallHeart(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - size, y - size,
                      x - size * 2, y + size / 3,
                      x, y + size * 2);
    ctx.bezierCurveTo(x + size * 2, y + size / 3,
                      x + size, y - size,
                      x, y);
    ctx.fillStyle = "red";
    ctx.shadowBlur = 10;
    ctx.shadowColor = "red";
    ctx.fill();
}
function drawNote(note) {
    ctx.font = "14px Arial";
    const padding = 10;

    const textWidth = ctx.measureText(note.text).width;
    const boxWidth = textWidth + padding * 2;
    const boxHeight = 30;

    // Fondo
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.roundRect(note.x, note.y, boxWidth, boxHeight, 8);
    ctx.fill();

    // 🔥 CENTRADO REAL
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(
        note.text,
        note.x + boxWidth / 2,
        note.y + boxHeight / 2
    );

    // Reset para no afectar otros textos
    ctx.textAlign = "start";
    ctx.textBaseline = "alphabetic";
}


// 💙 NUEVA FUNCIÓN — NOTA CENTRAL
function drawCenterNote() {
    const text1 = "Feliz San Valentín💙";
    const text2 = "Mi Angel";

    const width = 320;
    const height = 100;

    // Fondo
    ctx.fillStyle = "#001f5b";
    ctx.beginPath();
    ctx.roundRect(centerX - width/2, centerY - height/2, width, height, 20);
    ctx.fill();

    // Texto
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.font = "bold 28px Arial";
    ctx.fillText(text1, centerX, centerY - 10);
    ctx.font = "bold 24px Arial";
    ctx.fillText(text2, centerX, centerY + 25);
}

function animate() {

    let gradient = ctx.createRadialGradient(
        centerX, centerY, 100,
        centerX, centerY, canvas.width
    );
    gradient.addColorStop(0, "#02062e");
    gradient.addColorStop(1, "#040c3e");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    time += 0.05;

    let glow = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, 200);
    glow.addColorStop(0, "rgba(5, 23, 65, 0.35)");
    glow.addColorStop(1, "rgba(7, 31, 87, 0)");

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 200, 0, Math.PI * 2);
    ctx.fill();

    // 💙 CORAZÓN
    particles.forEach(p => {
        p.x += (p.targetX - p.x) * 0.05;
        p.y += (p.targetY - p.y) * 0.05;

        const scale = 1 + 0.08 * Math.sin(time);

        ctx.beginPath();
        ctx.arc(
            centerX + (p.x - centerX) * scale,
            centerY + (p.y - centerY) * scale,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#0f2a6b";
        ctx.shadowBlur = 25;
        ctx.shadowColor = "#1e3a8a";
        ctx.fill();
    });

    // ❤️ CORAZONES
    smallHearts.forEach(h => {
        h.y -= h.speedY;
        if (h.y < -20) {
            h.y = canvas.height + 20;
            h.x = Math.random() * canvas.width;
        }

        const dx = h.x - centerX;
        const dy = h.y - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > heartRadius) {
            drawSmallHeart(h.x, h.y, h.size);
        }
    });

    // 🖤 NOTAS
    notes.forEach(note => {
        note.y -= note.speedY;
        if (note.y < -40) {
            note.y = canvas.height + 40;
            note.x = Math.random() * canvas.width;
        }

        const dx = note.x - centerX;
        const dy = note.y - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > heartRadius) {
            drawNote(note);
        }
    });

    // 💙 AQUÍ SE DIBUJA LA NOTA EN EL CENTRO
    drawCenterNote();

    requestAnimationFrame(animate);
}

animate();
