'use client';
import { useEffect, useMemo, useState } from 'react';
import ProductList from './ProductList';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import CartSummary from './CartSummary';
import StatusMessage from './StatusMessage';


export default function Catalog() {
// shared state for products, filters, and cart
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState('');


// filters (lifted state)
const [category, setCategory] = useState('All');
const [maxPrice, setMaxPrice] = useState(''); // controlled input (string -> number)


// cart: { [productId]: quantity }
const [cart, setCart] = useState({});


// fetch products on mount
useEffect(() => {
let active = true;
(async () => {
try {
setLoading(true);
const res = await fetch('/api/products', { cache: 'no-store' });
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();
if (active) setProducts(data);
} catch (e) {
if (active) setError('Failed to load products.');
} finally {
if (active) setLoading(false);
}
})();
return () => {
active = false;
};
}, []);


// simulate inventory changes with interval + cleanup
useEffect(() => {
if (!products.length) return;
const timer = setInterval(() => {
setProducts(prev => {
if (!prev.length) return prev;
const index = Math.floor(Math.random() * prev.length);
const delta = Math.random() < 0.6 ? -1 : 1; // bias toward selling out
return prev.map((p, i) => {
if (i !== index) return p;
const nextStock = Math.max(0, Math.min(20, (p.stock ?? 0) + delta));
return { ...p, stock: nextStock };
});
});
}, 5000);
return () => clearInterval(timer);
}, [products.length]);


// derived data
const categories = useMemo(() => ['All', ...Array.from(new Set(products.map(p => p.category)))], [products]);


const filtered = useMemo(() => {
return products.filter(p => {
const byCategory = category === 'All' || p.category === category;
const byPrice = maxPrice === '' || p.price <= Number(maxPrice);
return byCategory && byPrice;
});
}, [products, category, maxPrice]);


// cart helpers
const cartCount = useMemo(() => Object.values(cart).reduce((a, b) => a + b, 0), [cart]);
const cartTotal = useMemo(() => {
return Object.entries(cart).reduce((sum, [id, qty]) => {
const prod = products.find(p => p.id === id);
return sum + (prod ? prod.price * qty : 0);
}, 0);
}, [cart, products]);


// callbacks: Add / Decrement / Reset
const addToCart = (id) => {
setProducts(prev => prev.map(p => (p.id === id && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p)));
}