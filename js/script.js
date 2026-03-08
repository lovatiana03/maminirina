document.addEventListener("DOMContentLoaded", () => {
    
    const petalContainer = document.getElementById("petal-container");

    // Fonction pour créer un pétale individuel
    function createPetal() {
        const petal = document.createElement("div");
        petal.classList.add("petal");

        // Taille aléatoire entre 10px et 20px
        const size = Math.random() * 10 + 10;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;

        // Position de départ centrée (autour de la photo)
        const startX = 50 + (Math.random() * 10 - 5); // % de largeur
        const startY = 30 + (Math.random() * 10 - 5); // % de hauteur

        // Position de fin (l'explosion va dans toutes les directions)
        const moveX = (Math.random() - 0.5) * 300; // pixels
        const moveY = (Math.random() - 0.5) * 300; // pixels

        petal.style.left = `${startX}%`;
        petal.style.top = `${startY}%`;

        // Couleur aléatoire (Nuances de rose)
        const colors = ['#ff758c', '#ffb3c6', '#ffc2d1', '#ffffff'];
        petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        // Injection d'une animation dynamique pour l'explosion
        petal.animate([
            { transform: `translate(0, 0) scale(0) rotate(0deg)`, opacity: 0 },
            { transform: `translate(${moveX * 0.2}px, ${moveY * 0.2}px) scale(1) rotate(${Math.random() * 90}deg)`, opacity: 1, offset: 0.2 },
            { transform: `translate(${moveX}px, ${moveY + 100}px) scale(0.5) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 1000, // Entre 2s et 3s
            easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
            fill: 'forwards'
        });

        petalContainer.appendChild(petal);

        // Supprimer le pétale du DOM après l'animation pour ne pas ralentir le site
        setTimeout(() => {
            petal.remove();
        }, 3000);
    }

    // Fonction pour déclencher l'explosion complète
    function explodePetals() {
        // Crée 30 pétales par explosion
        for (let i = 0; i < 30; i++) {
            createPetal();
        }
    }

    // Déclencher la première explosion immédiatement
    explodePetals();

    // Répéter l'explosion toutes les 5 secondes (5000 millisecondes)
    setInterval(explodePetals, 5000);
});