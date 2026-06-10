document.addEventListener('DOMContentLoaded', () => {
    Navigation.init();
    initialiserFormulaires();
    initialiserBoutonsOeil();
});

function initialiserFormulaires() {
    document.getElementById('formulaire-connexion')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('connexion-email')?.value || '';
        const mdp = document.getElementById('connexion-mdp')?.value || '';
        
        if (Utils.validerConnexion(email, mdp)) {
            const resultat = Auth.connexion(email, mdp);
            if (resultat.succes) {
                Utils.afficherNotification(`Bienvenue ${resultat.utilisateur.nomComplet} !`, 'succes');
                Navigation.changerVue(resultat.utilisateur.role === 'responsable' ? 
                    Navigation.VUES.DASHBOARD_RESPONSABLE : Navigation.VUES.DASHBOARD_CLIENT);
                document.getElementById('connexion-email').value = '';
                document.getElementById('connexion-mdp').value = '';
            } else {
                Utils.afficherNotification(resultat.message, 'erreur');
            }
        }
    });

    document.getElementById('formulaire-inscription')?.addEventListener('submit', (e) => {
        e.preventDefault();
        let telephone = document.getElementById('inscription-telephone')?.value || '';
        telephone = telephone.replace(/\s/g, '');
        
        if (Utils.validerInscription(
            document.getElementById('inscription-nom')?.value || '',
            document.getElementById('inscription-email')?.value || '',
            telephone,
            document.getElementById('inscription-mdp')?.value || '',
            document.getElementById('conditions-utilisation')?.checked || false
        )) {
            const resultat = Auth.inscription(
                document.getElementById('inscription-nom').value,
                document.getElementById('inscription-email').value,
                telephone,
                document.getElementById('inscription-mdp').value
            );
            
            if (resultat.succes) {
                Utils.afficherNotification(resultat.message, 'succes');
                document.querySelector('#formulaire-inscription')?.reset();
                Navigation.changerVue(Navigation.VUES.CONNEXION);
            } else {
                Utils.afficherNotification(resultat.message, 'erreur');
            }
        }
    });

    document.querySelector('.lien-inscription')?.addEventListener('click', (e) => {
        e.preventDefault();
        Navigation.changerVue(Navigation.VUES.INSCRIPTION);
    });
    
    document.querySelector('.pied-formulaire a')?.addEventListener('click', (e) => {
        e.preventDefault();
        Navigation.changerVue(Navigation.VUES.CONNEXION);
    });

    const btnAccesResponsable = document.querySelector('.bouton-acces-responsable');
    if (btnAccesResponsable) {
        btnAccesResponsable.disabled = true;
        btnAccesResponsable.style.opacity = '0.5';
        btnAccesResponsable.style.cursor = 'not-allowed';
        btnAccesResponsable.title = 'Désactivé - Utilisez le formulaire de connexion';
        
        btnAccesResponsable.addEventListener('click', (e) => {
            e.preventDefault();
            Utils.afficherNotification('Accès responsable désactivé. Veuillez vous connecter via le formulaire.', 'erreur');
        });
    }
    
    const btnAccesClient = document.querySelector('.bouton-acces-client');
    if (btnAccesClient) {
        btnAccesClient.disabled = true;
        btnAccesClient.style.opacity = '0.5';
        btnAccesClient.style.cursor = 'not-allowed';
        btnAccesClient.title = 'Désactivé - Utilisez le formulaire de connexion';
        
        btnAccesClient.addEventListener('click', (e) => {
            e.preventDefault();
            Utils.afficherNotification('Accès client désactivé. Veuillez vous connecter via le formulaire.', 'erreur');
        });
    }
}

function initialiserBoutonsOeil() {
    document.querySelectorAll('.bouton-oeil, .bouton-visibilite').forEach(btn => {
        btn.addEventListener('click', () => Utils.togglePasswordVisibility(btn));
    });
}