
const ClientDashboard = {
    init: () => {
        ClientDashboard.mettreAJourInfosUtilisateur();
        ClientDashboard.ecouterEvenements();
    },

    mettreAJourInfosUtilisateur: () => {
        const utilisateur = Auth.getUtilisateurConnecte();
        if (utilisateur) {
            const welcomeSpan = document.getElementById('client-nom');
            if (welcomeSpan) {
                welcomeSpan.textContent = utilisateur.nomComplet;
            }
        }
    },

    ecouterEvenements: () => {
        const btnDeconnexion = document.querySelector('.btn-deconnexion-client');
        if (btnDeconnexion) {
            // Supprimer les anciens écouteurs en clonant
            const nouveauBtn = btnDeconnexion.cloneNode(true);
            btnDeconnexion.parentNode.replaceChild(nouveauBtn, btnDeconnexion);
            
            nouveauBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Déconnexion dashboard client');
                Auth.deconnexion();
                Navigation.changerVue(Navigation.VUES.CONNEXION);
                Utils.afficherNotification('Déconnexion réussie', 'succes');
            });
        }
    }
};