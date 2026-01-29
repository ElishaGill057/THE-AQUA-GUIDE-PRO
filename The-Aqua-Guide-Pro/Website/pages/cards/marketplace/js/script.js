// Marketplace - Specific JavaScript


// Marketplace Functionality
let cart = [];

document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.btn-primary');
    
    addToCartButtons.forEach(button => {
        if (button.textContent.includes('Add to Cart')) {
            button.addEventListener('click', function() {
                const productCard = this.closest('.card');
                const productName = productCard.querySelector('h3').textContent;
                const productPrice = productCard.querySelector('.price, div[style*="font-size: 1.5rem"]').textContent;
                
                cart.push({
                    name: productName,
                    price: productPrice
                });
                
                console.log('Added to cart:', productName);
                alert('Added to cart: ' + productName);
            });
        }
    });
    
    console.log('🛒 Marketplace loaded!');
});
        