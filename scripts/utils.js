const Utils = {
    togglePasswordVisibility: (button) => {
        const input = button.previousElementSibling;
        const icon = button.querySelector('i');
        if (input) {
            const estMdp = input.type === 'password';
            input.type = estMdp ? 'text' : 'password';
            icon.classList.toggle('fa-eye', !estMdp);
            icon.classList.toggle('fa-eye-slash', estMdp);
        }
    },

    validerEmail: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    validerTelephone: (tel) => /^(77|78|70|76)[0-9]{7}$/.test(tel),
    validerMotDePasse: (mdp) => mdp && mdp.length >= 6,
    validerNomComplet: (nom) => nom && nom.trim().length >= 3,

    validerConnexion: (email, mdp) => {
        if (!email || !mdp) return Utils.afficherNotification('Tous les champs sont requis', 'erreur');
        if (!Utils.validerEmail(email)) return Utils.afficherNotification('Email invalide', 'erreur');
        if (!Utils.validerMotDePasse(mdp)) return Utils.afficherNotification('Mot de passe: min 6 caractères', 'erreur');
        return true;
    },

    validerInscription: (nom, email, tel, mdp, conditions) => {
        if (!nom || !email || !tel || !mdp) return Utils.afficherNotification('Tous les champs sont requis', 'erreur');
        if (!Utils.validerNomComplet(nom)) return Utils.afficherNotification('Nom: min 3 caractères', 'erreur');
        if (!Utils.validerEmail(email)) return Utils.afficherNotification('Email invalide', 'erreur');
        if (!Utils.validerTelephone(tel)) return Utils.afficherNotification('Téléphone invalide (ex: 771234567)', 'erreur');
        if (!Utils.validerMotDePasse(mdp)) return Utils.afficherNotification('Mot de passe: min 6 caractères', 'erreur');
        if (!conditions) return Utils.afficherNotification('Acceptez les conditions', 'erreur');
        return true;
    },

    afficherNotification: (message, type = 'erreur') => {
        const ancienne = document.querySelector('.notification-flottante');
        if (ancienne) ancienne.remove();

        const notif = document.createElement('div');
        notif.className = 'notification-flottante';
        notif.innerHTML = `<i class="fa-solid ${type === 'succes' ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i><span>${message}</span>`;
        Object.assign(notif.style, {
            position: 'fixed', top: '20px', right: '20px', padding: '12px 20px',
            borderRadius: '8px', background: type === 'succes' ? '#22c55e' : '#ef4444',
            color: 'white', fontFamily: 'Inter, sans-serif', fontSize: '14px',
            zIndex: '10000', display: 'flex', alignItems: 'center', gap: '10px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
        });
        document.body.appendChild(notif);
        setTimeout(() => notif.remove(), 3000);
    }
};

const style = document.createElement('style');
style.textContent = `
    @keyframes glisserEntree { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes glisserSortie { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
    .notification-flottante { animation: glisserEntree 0.3s ease; }
    .notification-flottante.fermer { animation: glisserSortie 0.3s ease; }
`;
document.head.appendChild(style);