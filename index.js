// Characters data repository
const alphaUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const alphaLower = "abcdefghijklmnopqrstuvwxyz";
const numbersList = "0123456789";
const symbolsList = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

// DOM Elements linkup
const displayInput = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const slider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const generateBtn = document.getElementById('generate-btn');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');

// 1. Dynamic Background Wallpaper System (Human Touch Element)
window.addEventListener('DOMContentLoaded', () => {
    const searchKeywords = ['cyberpunk', 'dark-abstract', 'space-minimalist', 'nature-dark'];
    const randomKeyword = searchKeywords[Math.floor(Math.random() * searchKeywords.length)];
    
    // Smooth high resolution fetch using curated open source keywords
    const imageUrl = `https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80`;
    
    // Hum live fresh random source link create kar rahe hain
    const dynamicUnsplashUrl = `https://source.unsplash.com/random/1600x900/?${randomKeyword}`;
    
    // Premium dark layer overlay to keep interface elements readable
    document.body.style.background = `linear-gradient(rgba(10, 15, 30, 0.65), rgba(10, 15, 30, 0.75)), url('${dynamicUnsplashUrl}') center/cover no-repeat`;
});

// Update slider visual length tracker
slider.addEventListener('input', (e) => {
    lengthVal.innerText = e.target.value;
});

// 2. Core Password Generator System
generateBtn.addEventListener('click', () => {
    const length = parseInt(slider.value);
    let allowedCharacters = "";
    
    if(document.getElementById('uppercase').checked) allowedCharacters += alphaUpper;
    if(document.getElementById('lowercase').checked) allowedCharacters += alphaLower;
    if(document.getElementById('numbers').checked) allowedCharacters += numbersList;
    if(document.getElementById('symbols').checked) allowedCharacters += symbolsList;
    
    // Human check confirmation logic
    if(allowedCharacters === "") {
        alert("Bhai, kam az kam ek character type toh check karein!");
        return;
    }
    
    let generatedPassword = "";
    for(let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedCharacters.length);
        generatedPassword += allowedCharacters[randomIndex];
    }
    
    displayInput.value = generatedPassword;
    evaluateStrength(generatedPassword, length);
});

// 3. Human Intuitive Security Strength Evaluator
function evaluateStrength(password, length) {
    let score = 0;
    if (length >= 14) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    // Color and messaging assignments
    let color = "#ef4444"; // Danger Red
    let label = "Weak (warning)";
    let width = "25%";

    if (score === 4 && length >= 12) {
        color = "#4ade80"; // Mint Green
        label = "Bulletproof (secure)";
        width = "100%";
    } else if (score >= 2 && length >= 10) {
        color = "#fbbf24"; // Amber Gold
        label = "Moderate (Better)";
        width = "65%";
    }

    // Apply styles smoothly
    strengthText.innerText = `Status: ${label}`;
    strengthText.style.color = color;
    
    // Custom internal progress styling logic via javascript injection
    document.styleSheets[0].addRule(`#strength-bar::before`, `width: ${width}; background-color: ${color};`);
}

// 4. Clipboard copy logic module
copyBtn.addEventListener('click', () => {
    if(!displayInput.value) return;
    
    navigator.clipboard.writeText(displayInput.value);
    
    // Feedback transition alert look
    const originalIcon = copyBtn.innerHTML;
    copyBtn.innerHTML = `<i class="fa-solid fa-check" style="color: #4ade80"></i>`;
    setTimeout(() => {
        copyBtn.innerHTML = originalIcon;
    }, 1500);
});