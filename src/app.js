console.log('hello world');
import { products } from '../data.js';
import productsTemplate from './template.hbs';

const containerRef = document.querySelector('.js-container');
const searchInputRef = document.querySelector('#search-input');
 
function renderProducts(productsArray) {
    const markup = productsTemplate(productsArray);
    containerRef.innerHTML = markup;
}

renderProducts(products);

searchInputRef.addEventListener('input', (event) => {
    const query = event.target.value.toLowerCase().trim();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query)
    );
    renderProducts(filteredProducts);
});
