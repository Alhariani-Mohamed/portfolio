/* ================================================
   FICHIER : main.js
   RÔLE    : Comportements interactifs communs
             à toutes les pages du site
   ================================================ */


/* ------------------------------------------------
   1. MENU HAMBURGER (navigation mobile)

   Sur mobile, le menu est caché. Quand on clique
   sur le bouton "≡", on ajoute/retire la classe
   "ouvert" sur la liste des liens.
   Le CSS fait le reste (voir style.css).
   ------------------------------------------------ */

// On récupère les éléments HTML dont on a besoin
var varBoutonBurger = document.querySelector('.nav-burger');
var varMenuLiens    = document.querySelector('.nav-liens');

// Si le bouton existe sur la page, on lui ajoute un écouteur
if (varBoutonBurger) {
    varBoutonBurger.addEventListener('click', function() {
        // toggle = ajoute la classe si elle n'est pas là, la retire sinon
        varMenuLiens.classList.toggle('ouvert');
    });
}


/* ------------------------------------------------
   2. MARQUER LE LIEN ACTIF DANS LA NAVIGATION

   On compare l'URL de chaque lien avec l'URL
   actuelle pour savoir sur quelle page on est,
   et on ajoute la classe "actif" au bon lien.
   ------------------------------------------------ */

// On récupère tous les liens du menu
var varLiensNav = document.querySelectorAll('.nav-liens a');

varLiensNav.forEach(function(varLien) {
    // Si l'URL du lien correspond à la page actuelle
    if (varLien.href === window.location.href) {
        varLien.classList.add('actif');
    }
});


/* ------------------------------------------------
   3. VALIDATION DU FORMULAIRE DE CONTACT

   Quand l'utilisateur soumet le formulaire,
   on vérifie que les champs sont remplis
   avant d'"envoyer" (ici on simule l'envoi).
   ------------------------------------------------ */

var varFormulaireContact = document.getElementById('formulaire-contact');

if (varFormulaireContact) {

    varFormulaireContact.addEventListener('submit', function(varEvenement) {

        // On empêche le rechargement de page par défaut
        varEvenement.preventDefault();

        // On récupère les valeurs des champs
        var varNom     = document.getElementById('champ-nom').value.trim();
        var varEmail   = document.getElementById('champ-email').value.trim();
        var varMessage = document.getElementById('champ-message').value.trim();

        // On suppose que tout est valide au départ
        var varFormulaireValide = true;

        // --- Vérification du nom ---
        if (varNom === '') {
            varAfficherErreur('erreur-nom', 'Veuillez entrer votre nom.');
            varFormulaireValide = false;
        } else {
            varCacherErreur('erreur-nom');
        }

        // --- Vérification de l'email ---
        // On utilise une expression régulière simple pour valider le format
        var varFormatEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!varFormatEmail.test(varEmail)) {
            varAfficherErreur('erreur-email', 'Veuillez entrer un email valide.');
            varFormulaireValide = false;
        } else {
            varCacherErreur('erreur-email');
        }

        // --- Vérification du message ---
        if (varMessage.length < 10) {
            varAfficherErreur('erreur-message', 'Le message doit contenir au moins 10 caractères.');
            varFormulaireValide = false;
        } else {
            varCacherErreur('erreur-message');
        }

        // Si tout est valide, on affiche le message de succès
        if (varFormulaireValide) {
            var varMsgSucces = document.getElementById('msg-succes');
            varMsgSucces.style.display = 'block';
            varFormulaireContact.reset(); // On vide le formulaire

            // On cache le message après 5 secondes
            setTimeout(function() {
                varMsgSucces.style.display = 'none';
            }, 5000);
        }
    });
}

/* Fonction utilitaire : affiche un message d'erreur */
function varAfficherErreur(varIdElement, varTexte) {
    var varElement = document.getElementById(varIdElement);
    varElement.textContent  = varTexte;
    varElement.style.display = 'block';
}

/* Fonction utilitaire : cache un message d'erreur */
function varCacherErreur(varIdElement) {
    document.getElementById(varIdElement).style.display = 'none';
}
