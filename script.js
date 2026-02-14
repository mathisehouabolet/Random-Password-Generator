const btnEl = document.querySelector('.btn') 
const inputEl = document.getElementById("input")
const iconEl = document.querySelector(".fa-copy")
const alertEl = document.querySelector(".alert-container")

btnEl.addEventListener("click", ()=>{
    createPassword()
})
iconEl.addEventListener("click",()=>{
    copyPassword();
    if(inputEl.value){
    alertEl.classList.add("active");

setTimeout(() => {
    alertEl.classList.remove("active");
  }, 3000);
}
});



// fonction de l'évènement
const createPassword = () => {
    // les caractères utilisé pour la génération
    
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz&{}[]¤_$*!:;?./+£µ%"
    // taille du mot de passe    
    let passwordLength = 14;
    let password = "";
    // repeter l'action de générer des chiffres aléatoire 
    for (let index = 0; index < passwordLength; index++) {
    const randomNum = Math.floor(Math.random() * chars.length);
    password += chars.substring(randomNum, randomNum + 1);  //substring(randomNum, randomNum + 1); = extrait le caractère choisi par le chiffre aléatoire 
    console.log(randomNum, password);
    inputEl.value = password;
} 
}

const copyPassword = () => {
inputEl.select(); //pour selectionner sur pc
inputEl.setSelectionRange(0, 9999);
navigator.clipboard.writeText(inputEl.value);
}

// let max = 10;
// const randomNumber = Math.floor(Math.random() * max);
// alert(randomNumber);





