
const Dashboard = {
    graphiqueEvolution: null,
    graphiqueDonut: null,

    init: () => {
        Dashboard.initialiserGraphiques();
        Dashboard.mettreAJourInfosUtilisateur();
        Dashboard.ecouterEvenements();
    },

    initialiserGraphiques: () => {
        const canvasEvolution = document.getElementById('graphique-evolution');
        const canvasDonut = document.getElementById('graphique-donut');
        
        if (canvasEvolution && typeof Chart !== 'undefined') {
            Dashboard.graphiqueEvolution = new Chart(canvasEvolution, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
                    datasets: [
                        {
                            label: 'Revenus',
                            data: [3200000, 3800000, 4100000, 4350000, 4620000, 4850000],
                            borderColor: '#D4E4FA',
                            backgroundColor: 'rgba(212, 228, 250, 0.1)',
                            tension: 0.3,
                            fill: true,
                            pointBackgroundColor: '#D4E4FA',
                            pointBorderColor: '#051424'
                        },
                        {
                            label: 'Dépenses',
                            data: [1450000, 1580000, 1720000, 1890000, 1980000, 2120000],
                            borderColor: '#FF7A00',
                            backgroundColor: 'rgba(255, 122, 0, 0.05)',
                            tension: 0.3,
                            fill: true,
                            pointBackgroundColor: '#FF7A00',
                            pointBorderColor: '#051424'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: {
                            grid: { color: 'rgba(255,255,255,0.05)' },
                            ticks: { color: '#E0C0AF', callback: (valeur) => `${(valeur / 1000000).toFixed(1)}M` }
                        },
                        x: { grid: { display: false }, ticks: { color: '#E0C0AF' } }
                    }
                }
            });
        }
        
        if (canvasDonut && typeof Chart !== 'undefined') {
            Dashboard.graphiqueDonut = new Chart(canvasDonut, {
                type: 'doughnut',
                data: {
                    labels: ['Ingrédients', 'Personnel', 'Frais Fixes'],
                    datasets: [{
                        data: [55, 25, 20],
                        backgroundColor: ['#FF7A00', '#3b82f6', '#6b7280'],
                        borderWidth: 0,
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    cutout: '65%',
                    plugins: { legend: { display: false } }
                }
            });
        }
    },

    mettreAJourInfosUtilisateur: () => {
        const utilisateur = Auth.getUtilisateurConnecte();
        if (utilisateur) {
            const nomProfil = document.querySelector('.nom-profil');
            const roleProfil = document.querySelector('.role-profil');
            const avatar = document.querySelector('.avatar-utilisateur');
            
            if (nomProfil) nomProfil.textContent = utilisateur.nomComplet.split(' ')[0] || utilisateur.nomComplet;
            if (roleProfil) roleProfil.textContent = utilisateur.role === 'responsable' ? 'Propriétaire' : 'Client';
            if (avatar) {
                const initiales = utilisateur.nomComplet.split(' ').map(mot => mot[0]).join('').toUpperCase().slice(0, 2);
                avatar.textContent = initiales;
            }
        }
    },

    ecouterEvenements: () => {
        const btnDeconnexion = document.querySelector('.bouton-deconnexion');
        if (btnDeconnexion) {
            // Supprimer les anciens écouteurs pour éviter les doublons
            const nouveauBtn = btnDeconnexion.cloneNode(true);
            btnDeconnexion.parentNode.replaceChild(nouveauBtn, btnDeconnexion);
            
            nouveauBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Déconnexion dashboard responsable');
                Navigation.deconnecter();
            });
        }
        
        const btnNouvelleCommande = document.querySelector('.bouton-nouvelle-commande');
        if (btnNouvelleCommande) {
            const nouveauBtn = btnNouvelleCommande.cloneNode(true);
            btnNouvelleCommande.parentNode.replaceChild(nouveauBtn, btnNouvelleCommande);
            
            nouveauBtn.addEventListener('click', () => {
                Utils.afficherNotification('Fonctionnalité à venir', 'info');
            });
        }
        
        const elementsNav = document.querySelectorAll('.element-nav');
        elementsNav.forEach(element => {
            const nouveauElement = element.cloneNode(true);
            element.parentNode.replaceChild(nouveauElement, element);
            
            nouveauElement.addEventListener('click', () => {
                const texte = nouveauElement.textContent.trim();
                Utils.afficherNotification(`Navigation vers ${texte} (à venir)`, 'info');
            });
        });
        
        const btnsPeriode = document.querySelectorAll('.btn-periode');
        btnsPeriode.forEach(btn => {
            const nouveauBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(nouveauBtn, btn);
            
            nouveauBtn.addEventListener('click', () => {
                document.querySelectorAll('.btn-periode').forEach(b => {
                    b.classList.remove('actif-periode');
                    b.classList.add('inactif-periode');
                });
                nouveauBtn.classList.add('actif-periode');
                nouveauBtn.classList.remove('inactif-periode');
                Utils.afficherNotification(`Période ${nouveauBtn.textContent} sélectionnée`, 'info');
            });
        });
        
        const btnCloche = document.querySelector('.bouton-cloche');
        if (btnCloche) {
            const nouveauBtn = btnCloche.cloneNode(true);
            btnCloche.parentNode.replaceChild(nouveauBtn, btnCloche);
            
            nouveauBtn.addEventListener('click', () => {
                Utils.afficherNotification('Aucune nouvelle notification', 'info');
            });
        }
        
        const btnRapport = document.querySelector('.bouton-rapport');
        if (btnRapport) {
            const nouveauBtn = btnRapport.cloneNode(true);
            btnRapport.parentNode.replaceChild(nouveauBtn, btnRapport);
            
            nouveauBtn.addEventListener('click', () => {
                Utils.afficherNotification('Génération du rapport...', 'info');
            });
        }
        
        const btnsPage = document.querySelectorAll('.btn-page');
        btnsPage.forEach(btn => {
            if (!btn.disabled) {
                const nouveauBtn = btn.cloneNode(true);
                btn.parentNode.replaceChild(nouveauBtn, btn);
                
                nouveauBtn.addEventListener('click', () => {
                    document.querySelectorAll('.btn-page').forEach(b => b.classList.remove('actif-page'));
                    nouveauBtn.classList.add('actif-page');
                });
            }
        });
    }
};