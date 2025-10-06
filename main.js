// dark and light mode
const dark_mode = document.getElementById("btn-color");
dark_mode.addEventListener("click",() =>{
    document.body.classList.toggle("light-mode");
});
// ALL CONSTS
const textInput = document.querySelector('.text-input');
const charCounter = document.querySelector('.characters-counter');
const wordCounter = document.querySelector('.words-counter');
const sentenceCounter = document.querySelector('.sentences-counter');
const excludeSpaces = document.getElementById('exclude-spaces');
const setLimit = document.getElementById('set-limit');
const limitInput = document.getElementById('limit');
const lettersList = document.querySelector('.letters');
// LIMIT BTN(activer or desactiver)
setLimit.addEventListener('change', () => {
    limitInput.disabled = !setLimit.checked;
});
// initiaalisation des lettres 
for(let i=65; i<=90; i++){
    const li = document.createElement('li');
    li.innerHTML = `<span class="character">${String.fromCharCode(i)}</span>
                    <progress value="0" max="100"></progress>
                    <span class="count">0 (0%)</span>`;
    lettersList.appendChild(li);
}
// creation letterOnly for lettersA-Z , object {counts} 
function updateLetterSection(text){
    const lettersOnly = text.replace(/[^a-zA-Z]/g,'').toUpperCase();
    const counts = {};
    lettersOnly.split('').forEach(l => counts[l] = (counts[l] || 0) + 1);
    // Vider la liste avant son affichage
    lettersList.innerHTML = '';
    //  un li pour chaque lettre écrite
    for(const char in counts){
        const count = counts[char];
        const percent = lettersOnly.length ? Math.round((count/lettersOnly.length)*100) : 0;
        const li = document.createElement('li');
        li.innerHTML = `<span class="character">${char}</span>
                        <progress value="${percent}" max="100"></progress>
                        <span class="count">${count} (${percent}%)</span>`;
        lettersList.appendChild(li);
    }
    // Afficher - cacher les lettres
    lettersList.style.display = lettersOnly.length ? 'block' : 'none';
    // Mettre à jour le message
    const msg = document.querySelector('.letter-density p');
    if(msg){
        msg.textContent = lettersOnly.length ? '' : "No character yet! Start typing to analyze your text";
    }
}
// all compteurs
function updateCounters(){
    let text = textInput.value;
    // Appliquer la limite de caractères si activée
    if(setLimit.checked && limitInput.value){
        const max = parseInt(limitInput.value);
        if(text.length > max){
            text = text.slice(0,max);
            textInput.value = text;
        }
    }
    // character counter
    const chars = excludeSpaces.checked ? text.replace(/\s/g,'').length : text.length;
    charCounter.textContent = chars;
    // word counter
    const words = text.trim().split(/\s+/).filter(w => w.length>0).length;
    wordCounter.textContent = words;
    // word sentences
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length>0).length;
    sentenceCounter.textContent = sentences;
    // update letters density
    updateLetterSection(text);
}
textInput.addEventListener('input', updateCounters);