// Fish Database - Specific JavaScript


// Fish Database Functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('input[placeholder*="Search"]');
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const fishCards = document.querySelectorAll('.card');
            
            fishCards.forEach(card => {
                const fishName = card.querySelector('h3').textContent.toLowerCase();
                if (fishName.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    console.log('🐠 Fish Database loaded!');
});
        