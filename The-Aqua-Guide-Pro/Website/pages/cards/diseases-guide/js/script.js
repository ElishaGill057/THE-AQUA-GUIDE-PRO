// Diseases Guide - Specific JavaScript


// Diseases Guide Functionality
document.addEventListener('DOMContentLoaded', function() {
    const diseaseCards = document.querySelectorAll('.card');
    
    diseaseCards.forEach(card => {
        card.addEventListener('click', function() {
            console.log('Disease card clicked');
            // Future: Open detailed modal
        });
    });
    
    console.log('🩺 Diseases Guide loaded!');
});
        