export async function GET() {
// 12 items across 4 categories
const products = [
{ id: 'p1', name: 'Ultrabook 13"', price: 1199, category: 'Electronics', stock: 5 },
{ id: 'p2', name: 'Noise-Cancel Headphones', price: 249, category: 'Electronics', stock: 7 },
{ id: 'p3', name: '4K Monitor 27"', price: 329, category: 'Electronics', stock: 4 },


{ id: 'p4', name: 'Ergo Desk Chair', price: 189, category: 'Furniture', stock: 6 },
{ id: 'p5', name: 'Standing Desk', price: 499, category: 'Furniture', stock: 3 },
{ id: 'p6', name: 'Bookshelf (Walnut)', price: 159, category: 'Furniture', stock: 8 },


{ id: 'p7', name: 'L’AMORE Tee – Black', price: 45, category: 'Apparel', stock: 10 },
{ id: 'p8', name: 'L’AMORE Hoodie – White', price: 85, category: 'Apparel', stock: 5 },
{ id: 'p9', name: 'Performance Joggers', price: 69, category: 'Apparel', stock: 9 },


{ id: 'p10', name: 'Leather Wallet', price: 59, category: 'Accessories', stock: 12 },
{ id: 'p11', name: 'Smartwatch Band', price: 29, category: 'Accessories', stock: 14 },
{ id: 'p12', name: 'USB‑C Hub', price: 39, category: 'Accessories', stock: 11 },
];


return Response.json(products);
}