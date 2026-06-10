
const Auth = {
    CLE_UTILISATEURS: 'samafood_utilisateurs',
    CLE_UTILISATEUR_CONNECTE: 'samafood_utilisateur_connecte',

    initialiserUtilisateurs: () => {
        if (!localStorage.getItem(Auth.CLE_UTILISATEURS)) {
            const utilisateursParDefaut = [
                {
                    id: '1',
                    nomComplet: 'Administrateur',
                    email: 'admin@samafood.sn',
                    motDePasse: 'admin123',
                    telephone: '771234567',
                    role: 'responsable',
                    dateInscription: new Date().toISOString()
                },
                {
                    id: '2',
                    nomComplet: 'Client Test',
                    email: 'client@samafood.sn',
                    motDePasse: 'client123',
                    telephone: '778888888',
                    role: 'client',
                    dateInscription: new Date().toISOString()
                }
            ];
            localStorage.setItem(Auth.CLE_UTILISATEURS, JSON.stringify(utilisateursParDefaut));
        }
    },

    getUtilisateurs: () => {
        const utilisateurs = localStorage.getItem(Auth.CLE_UTILISATEURS);
        return utilisateurs ? JSON.parse(utilisateurs) : [];
    },

    sauvegarderUtilisateurs: (utilisateurs) => {
        localStorage.setItem(Auth.CLE_UTILISATEURS, JSON.stringify(utilisateurs));
    },

    inscription: (nomComplet, email, telephone, motDePasse, role = 'client') => {
        const utilisateurs = Auth.getUtilisateurs();
        
        const emailExistant = utilisateurs.find(u => u.email === email);
        if (emailExistant) {
            return { succes: false, message: 'Cet email est déjà utilisé' };
        }
        
        const telephoneExistant = utilisateurs.find(u => u.telephone === telephone);
        if (telephoneExistant) {
            return { succes: false, message: 'Ce numéro de téléphone est déjà utilisé' };
        }
        
        const nouvelUtilisateur = {
            id: Date.now().toString(),
            nomComplet: nomComplet.trim(),
            email: email.toLowerCase(),
            telephone: telephone,
            motDePasse: motDePasse,
            role: role,
            dateInscription: new Date().toISOString()
        };
        
        utilisateurs.push(nouvelUtilisateur);
        Auth.sauvegarderUtilisateurs(utilisateurs);
        
        return { succes: true, message: 'Inscription réussie ! Connectez-vous.' };
    },

    connexion: (email, motDePasse) => {
        const utilisateurs = Auth.getUtilisateurs();
        const utilisateur = utilisateurs.find(u => 
            u.email === email.toLowerCase() && u.motDePasse === motDePasse
        );
        
        if (utilisateur) {
            const sessionUtilisateur = {
                id: utilisateur.id,
                nomComplet: utilisateur.nomComplet,
                email: utilisateur.email,
                telephone: utilisateur.telephone,
                role: utilisateur.role
            };
            localStorage.setItem(Auth.CLE_UTILISATEUR_CONNECTE, JSON.stringify(sessionUtilisateur));
            return { succes: true, utilisateur: sessionUtilisateur };
        }
        
        return { succes: false, message: 'Email ou mot de passe incorrect' };
    },

    deconnexion: () => {
        localStorage.removeItem(Auth.CLE_UTILISATEUR_CONNECTE);
    },

    estConnecte: () => {
        return localStorage.getItem(Auth.CLE_UTILISATEUR_CONNECTE) !== null;
    },

    getUtilisateurConnecte: () => {
        const utilisateur = localStorage.getItem(Auth.CLE_UTILISATEUR_CONNECTE);
        return utilisateur ? JSON.parse(utilisateur) : null;
    },

    getRole: () => {
        const utilisateur = Auth.getUtilisateurConnecte();
        return utilisateur ? utilisateur.role : null;
    },

    connexionRapide: (role) => {
        const utilisateurs = Auth.getUtilisateurs();
        const utilisateur = utilisateurs.find(u => u.role === role);
        
        if (utilisateur) {
            const sessionUtilisateur = {
                id: utilisateur.id,
                nomComplet: utilisateur.nomComplet,
                email: utilisateur.email,
                telephone: utilisateur.telephone,
                role: utilisateur.role
            };
            localStorage.setItem(Auth.CLE_UTILISATEUR_CONNECTE, JSON.stringify(sessionUtilisateur));
            return { succes: true, utilisateur: sessionUtilisateur };
        }
        
        return { succes: false, message: `Aucun compte ${role} trouvé` };
    }
};

Auth.initialiserUtilisateurs();