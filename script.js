const counterValue = document.getElementById('counter-value');
const incrementBtn = document.getElementById('increment-btn');
const decrementBtn = document.getElementById('decrement-btn');
let count = 0;
incrementBtn.addEventListener('click', function() {
    count++; 
    counterValue.textContent = count; 
});

decrementBtn.addEventListener('click', function() {
    count--; 
    counterValue.textContent = count; 
});
