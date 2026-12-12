document.querySelectorAll('[data-add-product]').forEach(button=>button.addEventListener('click',()=>addToCart(button.dataset.name,button.dataset.price)));
