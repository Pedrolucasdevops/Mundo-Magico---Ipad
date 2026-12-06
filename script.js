const canvas = document.getElementById('quadro');
const contexto = canvas.getContext('2d');
let corAtual = '#ff3b30';
let desenhoAtual = 'borboleta';
let desenhando = false;
let ultimoPonto = null;

function prepararFundo() {
    contexto.fillStyle = '#ffffff';
    contexto.fillRect(0, 0, canvas.width, canvas.height);
}

function iniciarTraço() {
    contexto.strokeStyle = '#333333';
    contexto.lineWidth = 5;
    contexto.lineCap = 'round';
    contexto.lineJoin = 'round';
}

function desenhoBorboleta(ctx) {
    ctx.beginPath();
    ctx.moveTo(350, 205);
    ctx.bezierCurveTo(260, 80, 170, 95, 185, 205);
    ctx.bezierCurveTo(195, 300, 290, 300, 350, 225);
    ctx.moveTo(350, 205);
    ctx.bezierCurveTo(440, 80, 530, 95, 515, 205);
    ctx.bezierCurveTo(505, 300, 410, 300, 350, 225);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(350, 225, 18, 85, 0, 0, Math.PI * 2);
    ctx.moveTo(340, 145);
    ctx.quadraticCurveTo(300, 95, 285, 75);
    ctx.moveTo(360, 145);
    ctx.quadraticCurveTo(400, 95, 415, 75);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(260, 190, 48, 70, -0.4, 0, Math.PI * 2);
    ctx.ellipse(440, 190, 48, 70, 0.4, 0, Math.PI * 2);
    ctx.stroke();
}

function desenhoFlores(ctx) {
    for (const [x, y] of [[220, 170], [350, 130], [480, 170]]) {
        for (let i = 0; i < 6; i++) {
            const angulo = i * Math.PI / 3;
            ctx.beginPath();
            ctx.ellipse(x + Math.cos(angulo) * 42, y + Math.sin(angulo) * 42, 28, 38, angulo, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y + 58);
        ctx.quadraticCurveTo(x + 20, y + 170, x, y + 245);
        ctx.moveTo(x - 10, y + 170);
        ctx.quadraticCurveTo(x - 70, y + 135, x - 60, y + 170);
        ctx.quadraticCurveTo(x - 45, y + 205, x - 8, y + 185);
        ctx.moveTo(x + 10, y + 200);
        ctx.quadraticCurveTo(x + 70, y + 165, x + 60, y + 200);
        ctx.quadraticCurveTo(x + 45, y + 235, x + 8, y + 215);
        ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(180, 375);
    ctx.quadraticCurveTo(350, 350, 520, 375);
    ctx.stroke();
}

function desenhoGatinho(ctx) {
    ctx.beginPath();
    ctx.arc(350, 235, 125, 0, Math.PI * 2);
    ctx.moveTo(250, 150);
    ctx.lineTo(235, 65);
    ctx.lineTo(300, 125);
    ctx.moveTo(450, 150);
    ctx.lineTo(465, 65);
    ctx.lineTo(400, 125);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(305, 220, 18, 0, Math.PI * 2);
    ctx.arc(395, 220, 18, 0, Math.PI * 2);
    ctx.moveTo(350, 255);
    ctx.lineTo(330, 275);
    ctx.lineTo(370, 275);
    ctx.closePath();
    ctx.moveTo(350, 275);
    ctx.quadraticCurveTo(320, 315, 290, 280);
    ctx.moveTo(350, 275);
    ctx.quadraticCurveTo(380, 315, 410, 280);
    ctx.moveTo(315, 290);
    ctx.lineTo(190, 270);
    ctx.moveTo(315, 310);
    ctx.lineTo(205, 330);
    ctx.moveTo(385, 290);
    ctx.lineTo(510, 270);
    ctx.moveTo(385, 310);
    ctx.lineTo(495, 330);
    ctx.stroke();
}

function desenhoPeixe(ctx) {
    ctx.beginPath();
    ctx.ellipse(360, 225, 170, 115, 0, 0, Math.PI * 2);
    ctx.moveTo(190, 225);
    ctx.lineTo(70, 145);
    ctx.lineTo(90, 225);
    ctx.lineTo(70, 305);
    ctx.closePath();
    ctx.moveTo(360, 115);
    ctx.lineTo(430, 55);
    ctx.lineTo(470, 125);
    ctx.moveTo(360, 335);
    ctx.lineTo(430, 395);
    ctx.lineTo(470, 325);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(450, 205, 18, 0, Math.PI * 2);
    ctx.moveTo(410, 300);
    ctx.quadraticCurveTo(360, 250, 300, 300);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(215, 225, 8, 0, Math.PI * 2);
    ctx.stroke();
}

function desenhoCasa(ctx) {
    ctx.beginPath();
    ctx.rect(190, 190, 320, 220);
    ctx.moveTo(150, 190);
    ctx.lineTo(350, 45);
    ctx.lineTo(550, 190);
    ctx.closePath();
    ctx.rect(315, 300, 70, 110);
    ctx.rect(225, 245, 65, 65);
    ctx.rect(410, 245, 65, 65);
    ctx.moveTo(257, 245);
    ctx.lineTo(257, 310);
    ctx.moveTo(225, 277);
    ctx.lineTo(290, 277);
    ctx.moveTo(442, 245);
    ctx.lineTo(442, 310);
    ctx.moveTo(410, 277);
    ctx.lineTo(475, 277);
    ctx.stroke();

    ctx.beginPath();
    ctx.rect(445, 90, 55, 95);
    ctx.stroke();
}

function desenhoDinossauro(ctx) {
    ctx.beginPath();
    ctx.moveTo(120, 330);
    ctx.quadraticCurveTo(170, 230, 250, 260);
    ctx.quadraticCurveTo(310, 150, 390, 190);
    ctx.quadraticCurveTo(430, 210, 455, 250);
    ctx.quadraticCurveTo(520, 260, 540, 320);
    ctx.quadraticCurveTo(510, 350, 450, 350);
    ctx.lineTo(440, 390);
    ctx.lineTo(400, 390);
    ctx.lineTo(390, 350);
    ctx.lineTo(250, 350);
    ctx.lineTo(240, 390);
    ctx.lineTo(200, 390);
    ctx.lineTo(195, 345);
    ctx.quadraticCurveTo(150, 370, 120, 330);
    ctx.closePath();
    ctx.moveTo(390, 190);
    ctx.quadraticCurveTo(365, 140, 430, 135);
    ctx.quadraticCurveTo(490, 135, 500, 180);
    ctx.lineTo(455, 250);
    ctx.moveTo(430, 145);
    ctx.lineTo(420, 115);
    ctx.moveTo(470, 150);
    ctx.lineTo(475, 120);
    ctx.moveTo(455, 250);
    ctx.lineTo(530, 250);
    ctx.moveTo(410, 170);
    ctx.lineTo(420, 175);
    ctx.stroke();
}

function desenharModelo() {
    prepararFundo();
    iniciarTraço();

    const desenhos = {
        borboleta: desenhoBorboleta,
        flores: desenhoFlores,
        gatinho: desenhoGatinho,
        peixe: desenhoPeixe,
        casa: desenhoCasa,
        dinossauro: desenhoDinossauro
    };

    desenhos[desenhoAtual]?.(contexto);
}

function mudarCor(cor) {
    corAtual = cor;
}

function limparTela() {
    desenharModelo();
}

function pontoDoCanvas(evento) {
    const rect = canvas.getBoundingClientRect();
    const touch = evento.touches?.[0] ?? evento;
    return {
        x: (touch.clientX - rect.left) * canvas.width / rect.width,
        y: (touch.clientY - rect.top) * canvas.height / rect.height
    };
}

canvas.addEventListener('pointerdown', (evento) => {
    evento.preventDefault();
    desenhando = true;
    canvas.setPointerCapture(evento.pointerId);
    ultimoPonto = pontoDoCanvas(evento);
});

canvas.addEventListener('pointermove', (evento) => {
    if (!desenhando) return;
    evento.preventDefault();
    const ponto = pontoDoCanvas(evento);

    contexto.beginPath();
    contexto.moveTo(ultimoPonto.x, ultimoPonto.y);
    contexto.lineTo(ponto.x, ponto.y);
    contexto.strokeStyle = corAtual;
    contexto.lineWidth = corAtual === '#ffffff' ? 28 : 18;
    contexto.lineCap = 'round';
    contexto.lineJoin = 'round';
    contexto.stroke();
    ultimoPonto = ponto;
});

canvas.addEventListener('pointerup', () => {
    desenhando = false;
    ultimoPonto = null;
});

canvas.addEventListener('pointercancel', () => {
    desenhando = false;
    ultimoPonto = null;
});

document.querySelectorAll('.desenho').forEach((botao) => {
    botao.addEventListener('click', () => {
        document.querySelectorAll('.desenho').forEach((item) => item.classList.remove('selecionado'));
        botao.classList.add('selecionado');
        desenhoAtual = botao.dataset.desenho;
        desenharModelo();
    });
});

function mudarAba(id, botao) {
    document.querySelectorAll('.aba').forEach((aba) => aba.classList.remove('ativa'));
    document.getElementById(id)?.classList.add('ativa');
    document.querySelectorAll('.nav-btn').forEach((item) => item.classList.remove('active'));
    botao.classList.add('active');
}

function falar(texto) {
    if (!('speechSynthesis' in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const frase = new SpeechSynthesisUtterance(texto);
    frase.lang = 'pt-BR';
    frase.rate = 0.82;
    frase.pitch = 1.15;

    const vozes = window.speechSynthesis.getVoices();
    const vozPtBr = vozes.find((voz) => voz.lang.toLowerCase().startsWith('pt-br'))
        ?? vozes.find((voz) => voz.lang.toLowerCase().startsWith('pt'));
    if (vozPtBr) {
        frase.voice = vozPtBr;
    }

    window.speechSynthesis.speak(frase);
}

const nomesNumeros = [
    'Um', 'Dois', 'Três', 'Quatro', 'Cinco',
    'Seis', 'Sete', 'Oito', 'Nove', 'Dez'
];

const numeros = document.getElementById('lista-numeros');
for (let numero = 1; numero <= 10; numero++) {
    const botao = document.createElement('button');
    botao.className = 'btn-item';
    botao.textContent = numero;
    botao.onclick = () => {
        document.querySelector('#visor-numero .destaque').textContent = numero;
        document.querySelector('#visor-numero .texto-extenso').textContent = nomesNumeros[numero - 1];
        document.querySelector('#visor-numero .objetos').textContent = '⭐'.repeat(numero);
        falar(`${numero}. ${nomesNumeros[numero - 1]}`);
    };
    numeros?.appendChild(botao);
}

const exemplosAlfabeto = {
    A: 'A de Abelha', B: 'B de Bola', C: 'C de Casa', D: 'D de Dado',
    E: 'E de Elefante', F: 'F de Foca', G: 'G de Girafa', H: 'H de Helicóptero',
    I: 'I de Igreja', J: 'J de Jacaré', K: 'K de Kiwi', L: 'L de Leão',
    M: 'M de Macaco', N: 'N de Navio', O: 'O de Ovo', P: 'P de Pato',
    Q: 'Q de Queijo', R: 'R de Rosa', S: 'S de Sol', T: 'T de Trem',
    U: 'U de Uva', V: 'V de Vaca', W: 'W de Wi-Fi', X: 'X de Xícara',
    Y: 'Y de Yoga', Z: 'Z de Zebra'
};

const letras = document.getElementById('lista-letras');
for (const letra of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    const botao = document.createElement('button');
    botao.className = 'btn-item';
    botao.textContent = letra;
    botao.onclick = () => {
        document.querySelector('#visor-letra .destaque').textContent = letra;
        document.querySelector('#visor-letra .texto-extenso').textContent = exemplosAlfabeto[letra];
        falar(exemplosAlfabeto[letra]);
    };
    letras?.appendChild(botao);
}

document.querySelector('.desenho')?.classList.add('selecionado');
desenharModelo();
