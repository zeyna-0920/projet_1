// Attendre que le DOM soit complètement chargé
document.addEventListener('DOMContentLoaded', function() {
    // Sélectionner les éléments du DOM
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');
    const currentColorElement = document.getElementById('current-color');
    
    // Fonction pour générer une couleur hexadécimale aléatoire
    function getRandomColor() {
        // Générer trois valeurs aléatoires pour R, G et B (0-255)
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        
        // Convertir en format hexadécimal
        const hexR = r.toString(16).padStart(2, '0');
        const hexG = g.toString(16).padStart(2, '0');
        const hexB = b.toString(16).padStart(2, '0');
        
        // Retourner la couleur hexadécimale complète
        return `#${hexR}${hexG}${hexB}`.toUpperCase();
    }
    
    // Fonction pour mettre à jour la couleur de la boîte
    function updateColor() {
        // Générer une nouvelle couleur aléatoire
        const newColor = getRandomColor();
        
        // Appliquer la nouvelle couleur à la boîte
        colorBox.style.backgroundColor = newColor;
        
        // Mettre à jour l'affichage du code couleur
        currentColorElement.textContent = newColor;
        
        // Ajouter une animation pour le changement de couleur
        colorBox.classList.remove('color-change-animation');
        // Réinitialiser l'animation pour qu'elle puisse être rejouée
        void colorBox.offsetWidth; // Truc pour réinitialiser l'animation
        colorBox.classList.add('color-change-animation');
        
        // Changer également la couleur du texte si la couleur est trop sombre
        updateTextColor(newColor);
        
        // Afficher un message dans la console pour le débogage
        console.log(`Couleur changée en : ${newColor}`);
    }
    
    // Fonction pour déterminer si une couleur est sombre ou claire
    function isDarkColor(hexColor) {
        // Convertir la couleur hex en RGB
        const hex = hexColor.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);
        
        // Calculer la luminance (formule de luminance relative)
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        
        // Retourner true si la couleur est sombre
        return luminance < 0.5;
    }
    
    // Fonction pour mettre à jour la couleur du texte en fonction du fond
    function updateTextColor(backgroundColor) {
        // Changer la couleur du texte à l'intérieur de la boîte si nécessaire
        // Pour cet exemple, on pourrait ajouter du texte dans la boîte plus tard
        // Pour l'instant, on va juste changer la couleur de la bordure
        if (isDarkColor(backgroundColor)) {
            colorBox.style.borderColor = '#ffffff';
        } else {
            colorBox.style.borderColor = '#2c3e50';
        }
    }
    
    // Ajouter un écouteur d'événement au bouton
    changeColorBtn.addEventListener('click', updateColor);
    
    // Ajouter également un écouteur d'événement à la boîte de couleur
    colorBox.addEventListener('click', updateColor);
    
    // Générer une couleur initiale aléatoire au chargement de la page
    updateColor();
    
    // Ajouter un effet visuel lors du survol de la boîte
    colorBox.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.03)';
    });
    
    colorBox.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    // Fonction bonus : générer une palette de couleurs complémentaires
    function generateComplementaryColor(hexColor) {
        // Cette fonction pourrait être utilisée pour étendre l'application
        // Par exemple, afficher des couleurs complémentaires ou analogues
        console.log("Fonction de génération de couleurs complémentaires prête à être implémentée");
    }
    
    // Afficher un message dans la console au chargement
    console.log('Changeur de couleurs interactif chargé avec succès !');
    console.log('Cliquez sur le bouton ou sur la boîte pour changer la couleur.');
});