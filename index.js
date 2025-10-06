const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a",
    "b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4",
    "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const pwContainer1 = document.getElementById('pwcontainer1');
const pwContainer2 = document.getElementById('pwcontainer2');

const slider = document.getElementById('pwLength');
const sliderOut = document.getElementById('pwOutput');

let passwordLength = 8

slider.addEventListener('input', ()=> {
    sliderOut.textContent = slider.value
    passwordLength = slider.value
})

function generateSinglePassword() {
    let password = ''

    for (let i = 0; i < passwordLength; i++) {
        const randomChar = Math.floor(Math.random() * characters.length)

        password += characters[randomChar]
    };

    return password
};

function generatePasswords() {
    pwContainer1.textContent = generateSinglePassword();
    pwContainer2.textContent = generateSinglePassword();
};

pwContainer1.addEventListener('click', ()=> {
    navigator.clipboard.writeText(pwContainer1.textContent);
});

pwContainer2.addEventListener('click', ()=> {
    navigator.clipboard.writeText(pwContainer2.textContent)
})