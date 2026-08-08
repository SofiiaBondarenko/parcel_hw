console.log('hello world');

import { products } from '../data.js';
import productCardsTemplate from './templates/product-cards.hbs';
const productsListRef = document.querySelector('.js-products-list');
const markup = productCardsTemplate(products);
productsListRef.innerHTML = markup;


