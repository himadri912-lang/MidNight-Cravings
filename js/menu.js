document.querySelectorAll('.filter-btn').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter-btn').forEach(item=>item.classList.remove('active'));
  button.classList.add('active');
  const category=button.dataset.filter;
  document.querySelectorAll('.food-card[data-category]').forEach(card=>{
    card.classList.toggle('hide',category!=='all' && card.dataset.category!==category);
  });
}));
document.querySelectorAll('[data-add-food]').forEach(button=>button.addEventListener('click',()=>addToCart(button.dataset.name,button.dataset.price)));
