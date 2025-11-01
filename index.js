const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let size = document.getElementById("password-size")
let password1 = document.getElementById("password1-txt")
let password2 = document.getElementById("password2-txt")
let symbols = document.getElementById("symbols-checkbox")

function generate() {
    let password = ""
    let incSymbols = symbols.checked
    for(let i=0; i<=size.value; i++) {
        if(incSymbols) password += characters[Math.floor(Math.random()*characters.length)];
        else password += characters[Math.floor(Math.random()*61)];
    }
    return password;
}

function render() {
    password1.textContent = generate();
    password2.textContent = generate();
}

function copy1() {
    navigator.clipboard.writeText(password1.textContent)
}

function copy2() {
    navigator.clipboard.writeText(password2.textContent)
}