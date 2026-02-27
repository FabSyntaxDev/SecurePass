// Elementos
const pwInput = document.getElementById('password');
const lengthSlider = document.getElementById('length');
const lengthOut = document.getElementById('lengthValue');
const genBtn = document.getElementById('generate');
const copyBtn = document.getElementById('copyBtn');
const strBar = document.getElementById('strengthBar');
const strText = document.getElementById('strengthText');

const chUpper = document.getElementById('uppercase');
const chLower = document.getElementById('lowercase');
const chNum = document.getElementById('numbers');
const chSym = document.getElementById('symbols');
const chAmb = document.getElementById('ambiguous');
const chMem = document.getElementById('memorable');

// Lista de palavras PT-BR (expanda se quiser)
const palavras = [
    'sol', 'lua', 'rio', 'mar', 'montanha', 'praia', 'floresta', 'cidade', 'amor', 'vida',
    'sonho', 'estrela', 'vento', 'fogo', 'água', 'terra', 'céu', 'nuvem', 'flor', 'árvore',
    'gato', 'cachorro', 'cavalo', 'passaro', 'leão', 'tigre', 'elefante', 'viagem', 'música', 'café'
];

lengthSlider.oninput = () => lengthOut.textContent = lengthSlider.value;

genBtn.onclick = generatePassword;

copyBtn.onclick = () => {
    if (!pwInput.value) return;
    navigator.clipboard.writeText(pwInput.value).then(() => {
        copyBtn.querySelector('.text').textContent = 'Copiado!';
        copyBtn.querySelector('.icon').textContent = '✔';
        setTimeout(() => {
            copyBtn.querySelector('.text').textContent = 'Copiar';
            copyBtn.querySelector('.icon').textContent = '📋';
        }, 2200);
    });
};

function generatePassword() {
    const len = +lengthSlider.value;
    let chars = '';
    let senha = '';

    if (chMem.checked) {
        // Modo memorável: 3–5 palavras + número + símbolo
        const qtdPalavras = Math.max(3, Math.min(5, Math.floor(len / 7)));
        for (let i = 0; i < qtdPalavras; i++) {
            let palavra = palavras[Math.floor(Math.random() * palavras.length)];
            senha += palavra.charAt(0).toUpperCase() + palavra.slice(1).toLowerCase();
        }
        senha += Math.floor(Math.random() * 100).toString().padStart(2, '0');
        senha += ['!', '@', '#', '$', '%', '&'][Math.floor(Math.random() * 6)];
        senha = senha.slice(0, len); // ajusta tamanho
    } else {
        if (chUpper.checked) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        if (chLower.checked) chars += 'abcdefghijklmnopqrstuvwxyz';
        if (chNum.checked) chars += '0123456789';
        if (chSym.checked) chars += '!@#$%^&*()_+-=[]{};:,.<>?';

        if (chAmb.checked) {
            chars = chars.replace(/[0O1Il]/g, '');
        }

        if (!chars) {
            pwInput.value = 'Marque ao menos uma categoria!';
            updateStrength('');
            return;
        }

        for (let i = 0; i < len; i++) {
            senha += chars[Math.floor(Math.random() * chars.length)];
        }
    }

    pwInput.value = senha;
    updateStrength(senha);
}

function updateStrength(senha) {
    if (!senha) {
        strBar.style.width = '0%';
        strText.textContent = 'Força da senha: —';
        return;
    }

    let pontos = senha.length * 4;          // base
    if (senha.length >= 12) pontos += 20;
    if (senha.length >= 16) pontos += 20;
    if (/[A-Z]/.test(senha)) pontos += 15;
    if (/[a-z]/.test(senha)) pontos += 15;
    if (/[0-9]/.test(senha)) pontos += 15;
    if (/[^A-Za-z0-9]/.test(senha)) pontos += 20;
    if (chMem.checked) pontos += 30;        // bonus memorável

    let percent = Math.min(100, pontos);
    let cor = percent < 50 ? 'var(--danger)' : percent < 75 ? 'var(--warning)' : 'var(--success)';
    let texto = percent < 50 ? 'Fraca' : percent < 75 ? 'Boa' : 'Excelente';

    strBar.style.width = percent + '%';
    strBar.style.background = cor;
    strText.textContent = `Força da senha: ${texto} (${Math.round(percent)}%)`;
}

// Primeira geração ao carregar
generatePassword();