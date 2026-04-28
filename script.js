// Počkáme, až se celá stránka načte
document.querySelector('form').addEventListener('submit', function(udalost) {
    // Tohle se stane, když někdo klikne na ODESLAT
    const jmeno = document.getElementsByName('jméno')[0].value;
    
    alert("Děkujeme, pane/paní " + jmeno + "! Váš požadavek byl odeslán na úřad k vyřízení.");
});