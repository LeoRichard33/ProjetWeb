

const button_form = document.querySelector('#rejoindre');
const form = document.querySelector('#formulaire');

button_form.addEventListener('click', () => {

    document.querySelector('#formulaire').style.display = 'block';
    document.querySelector('#secteam').style.opacity = '0.8';
    document.querySelector('#rejoindre').style.display = 'none';
});

function reinitialiser() {
    setTimeout(() => {
    document.querySelector('#formulaire').style.display = 'none';
    document.querySelector('#rejoindre').style.display = 'none';
    document.querySelector('#secteam').style.opacity = '1';
    document.querySelector('#form_valid').style.display = 'none';
    document.querySelector('#form_invalid').style.display = 'none';
    document.querySelector('#rejoindre').style.display = 'block';
}, 5000);
}

const confirm_formulaire = document.querySelector('#confirm_formulaire');

confirm_formulaire.addEventListener('click', (event) => {
    
    event.preventDefault();
    const nom = document.querySelector('#nom').value;
    const prenom = document.querySelector('#prenom').value;
    const signe_astro = document.querySelector('#signe_astro').value;

    if (nom === "" || prenom === "" || signe_astro === "") {
        alert("Attention : tous les champs doivent être remplis !");
        event.preventDefault();
    }

    if (signe_astro === "taureau" || signe_astro === "balance" || signe_astro === "vierge" || signe_astro === "cancer" || signe_astro === "bélier") {
        document.querySelector('#form_valid').style.display = 'block';
    }
    else 
        document.querySelector('#form_invalid').style.display = 'block';
    
    reinitialiser();
}
);