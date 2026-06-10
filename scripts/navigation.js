const Navigation = {
    VUES: { 
        CONNEXION: 'connexion', 
        INSCRIPTION: 'inscription', 
        DASHBOARD_RESPONSABLE: 'dashboard-responsable', 
        DASHBOARD_CLIENT: 'dashboard-client' 
    },

    _dashboardInitialise: false,
    _clientInitialise: false,

    init: () => {
        window.addEventListener('popstate', () => Navigation.verifierRedirection());
        Navigation.verifierRedirection();
    },

    changerVue: (vueId) => {
        document.querySelectorAll('.vue').forEach(vue => vue.classList.remove('actif'));
        const vueActive = document.querySelector(`.vue[data-vue="${vueId}"]`);
        if (vueActive) {
            vueActive.classList.add('actif');
            const url = new URL(window.location);
            url.searchParams.set('vue', vueId);
            window.history.pushState({}, '', url);
            Navigation.initDashboardSiNecessaire(vueId);
        }
    },

    initDashboardSiNecessaire: (vueId) => {
        if (vueId === Navigation.VUES.DASHBOARD_RESPONSABLE && !Navigation._dashboardInitialise) {
            Dashboard.init();
            Navigation._dashboardInitialise = true;
        } else if (vueId === Navigation.VUES.DASHBOARD_CLIENT && !Navigation._clientInitialise) {
            ClientDashboard.init();
            Navigation._clientInitialise = true;
        }
    },

    verifierRedirection: () => {
        const utilisateur = Auth.getUtilisateurConnecte();
        if (utilisateur) {
            Navigation.changerVue(utilisateur.role === 'responsable' ? 
                Navigation.VUES.DASHBOARD_RESPONSABLE : Navigation.VUES.DASHBOARD_CLIENT);
        } else {
            Navigation.changerVue(Navigation.VUES.CONNEXION);
        }
    },

    deconnecter: () => {
        Auth.deconnexion();
        Navigation._dashboardInitialise = false;
        Navigation._clientInitialise = false;
        Navigation.changerVue(Navigation.VUES.CONNEXION);
        Utils.afficherNotification('Déconnexion réussie', 'succes');
    }
};