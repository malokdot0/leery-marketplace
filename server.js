const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
const products = [
{id:1,name:'Wireless Bluetooth Headphones',category:'Electronics',price:3499,oldPrice:5999,discount:42,emoji:'🎧',tag:'Best seller'},
{id:2,name:'Smart Watch Series 8',category:'Electronics',price:4299,oldPrice:6999,discount:39,emoji:'⌚',tag:'Hot deal'},
{id:3,name:'Everyday Casual Sneakers',category:'Fashion',price:2899,oldPrice:4500,discount:36,emoji:'👟',tag:'Popular'},
{id:4,name:'Classic Leather Handbag',category:'Fashion',price:3199,oldPrice:5200,discount:38,emoji:'👜',tag:'New'},
{id:5,name:'Ceramic Coffee Mug Set',category:'Home & Living',price:1199,oldPrice:1800,discount:33,emoji:'☕',tag:'Value pick'},
{id:6,name:'Portable Blender',category:'Home & Living',price:2499,oldPrice:3900,discount:36,emoji:'🥤',tag:'Trending'},
{id:7,name:'Skincare Essentials Kit',category:'Beauty',price:1899,oldPrice:2800,discount:32,emoji:'🧴',tag:'Top rated'},
{id:8,name:'Ergonomic Office Chair',category:'Home & Living',price:18999,oldPrice:24999,discount:24,emoji:'🪑',tag:'Premium'}
];
const services = [
{id:1,title:'Professional Logo & Brand Design',provider:'PixelCraft Studio',category:'Design',price:3500,rating:4.9,emoji:'🎨'},
{id:2,title:'WordPress Website Development',provider:'WebNest Solutions',category:'Development',price:12000,rating:4.8,emoji:'💻'},
{id:3,title:'SEO Website Audit',provider:'RankRise Digital',category:'Marketing',price:5000,rating:4.9,emoji:'📈'},
{id:4,title:'Product Photography',provider:'Lens & Light',category:'Photography',price:6500,rating:4.7,emoji:'📸'},
{id:5,title:'Home Electrical Repair',provider:'Faisalabad Electric Care',category:'Home services',price:1800,rating:4.8,emoji:'🔧'},
{id:6,title:'Math & Science Online Tutoring',provider:'LearnBridge Tutors',category:'Education',price:1500,rating:5.0,emoji:'📚'}
];
let orders = [];
app.get('/api/health', (req,res) => res.json({ok:true,brand:'Leery',mode:'DEMO'}));
app.get('/api/products', (req,res) => res.json(products));
app.get('/api/services', (req,res) => res.json(services));
app.get('/api/orders', (req,res) => res.json(orders));
app.post('/api/orders', (req,res) => {
 const {items,buyer='Demo Buyer'} = req.body || {};
 if (!Array.isArray(items) || !items.length) return res.status(400).json({error:'Cart is empty'});
 const order = {id:'LY'+Date.now().toString().slice(-8),buyer,items,total:items.reduce((s,x)=>s+x.price*x.qty,0),status:'Demo order received',createdAt:new Date().toISOString()};
 orders.unshift(order); res.status(201).json(order);
});
app.post('/api/seller/products', (req,res) => res.status(201).json({message:'Demo listing received. Connect database to persist listings.',product:req.body}));
app.get('/services', (req,res) => res.sendFile(path.join(__dirname,'public','services.html')));
app.get('/seller', (req,res) => res.sendFile(path.join(__dirname,'public','seller.html')));
app.get('/seller-center', (req,res) => res.redirect('/seller'));
const port = process.env.PORT || 3000;
app.listen(port,'0.0.0.0',() => console.log('Leery running on '+port));