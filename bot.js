const mineflayer = require('mineflayer');

// ======================================
// 1. KONFIGURACJA BOTA I HASŁO - ZGODNIE Z TWOJĄ PROŚBĄ
// ======================================
const bot = mineflayer.createBot({
    host: 'ultraplay.falixsrv.me', // <-- Ustawione
    username: 'Bot_0',             // <-- Ustawione
    version: '1.19.4',             // <-- Ustawione
    auth: 'offline'
});

// WAŻNE! Wpisz tutaj hasło, którego bot będzie używał na serwerze.
const BOT_PASSWORD = 'AZERT210'; // <-- ZMIEŃ NA WŁASNE HASŁO!


// ==========================================================
// 2. FUNKCJA URUCHAMIAJĄCA ZADANIA BOTA (PO ZALOGOWANIU)
// ==========================================================
let botIsReady = false; 

function startBotActions() {
    // Ta funkcja uruchomi się tylko raz
    if (botIsReady) return;
    botIsReady = true;

    console.log('SUCCESS! Logged in. Starting main tasks...');

    // --- ZADANIE 1: CIĄGŁE CHODZENIE ---
    // Zadanie chodzenia pozostaje bez zmian.
    setTimeout(() => {
        console.log('Starting march to Z+.');
        bot.look(0, 0, true);
        bot.setControlState('forward', true);
    }, 2000);

    // --- ZADANIE 2 (WYSYŁANIE WIADOMOŚCI) ZOSTAŁO PRZENIESIONE DO bot.on('chat') ---
}


// ======================================
// 3. "MÓZG" BOTA - MODUŁ LOGOWANIA I REAGOWANIA
// ======================================
bot.on('chat', (username, message) => {
    // Ignoruj wiadomości od samego bota, aby uniknąć pętli
    if (username === bot.username) return;

    console.log(`[CHAT] <${username}>: ${message}`);
    const lowerCaseMessage = message.toLowerCase();

    // --- Logika logowania (bez zmian) ---
    // Sprawdza, czy serwer prosi o zalogowanie lub zarejestrowanie się
    if (lowerCaseMessage.includes('login') || lowerCaseMessage.includes('log in')) {
        console.log('Login request detected. Sending password...');
        bot.chat(`/login ${BOT_PASSWORD}`);
    } else if (lowerCaseMessage.includes('register')) {
        console.log('Register request detected. Registering...');
        bot.chat(`/register ${BOT_PASSWORD} ${BOT_PASSWORD}`);
    }
    
    // Sprawdza, czy logowanie się powiodło i uruchamia zadania
    if (lowerCaseMessage.includes('logged in') || lowerCaseMessage.includes('authenticated')) {
        startBotActions();
    }
    
    // 🔥 TUTAJ JEST NOWA LOGIKA REAGOWANIA NA "ITEMY" 🔥
    if (lowerCaseMessage.includes('itemy')) {
        console.log(`Detected "itemy" in a message from ${username}. Responding...`);
        bot.chat('Heja!');
    }

    // Komenda 'stój' do zatrzymania ruchu
    if (message === 'stój') {
        console.log('Received "stój" command.');
        bot.setControlState('forward', false); 
        bot.chat('Zatrzymany!');
    }
});


// Moduły obsługi błędów
bot.on('kicked', (reason) => console.log('Bot was kicked:', reason));
bot.on('error', (err) => console.log('An error occurred:', err));
bot.on('end', (reason) => console.log('Disconnected:', reason));