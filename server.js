const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({limit:'1mb'}));
app.use(express.static(path.join(__dirname,'public')));
const products = [
{id:1,name:'Wireless Bluetooth Headphones',category:'Electronics',price:3499,oldPrice:5999,discount:42,emoji:'🎧',tag:'Best seller'},
{id:2,name:'Smart Watch Series 8',category:'Electronics',price:4299,oldPrice:6999,discount:39,emoji:'⌚',tag:'Hot deal'},
{id:3,name:'Everyday Casual Sneakers',category:'Fashion',price:2899,oldPrice:4500,discount:36,emoji:'👟',tag:'Popular'},
{id:4,name:'Classic Leather Handbag',category:'Fashion',price:3199,oldPrice:5200,discount:38,emoji:'👜',tag:'New'},
{id:5,name:'Ceramic Coffee Mug Set',category:'Home & Living',price:1199,oldPrice:1800,discount:33,emoji:'☕',tag:'Value pick'},
{id:6,name:'Portable Blender',category:'Home & Living',price:2499,oldPrice:3900,discount:36,emoji:'🥤',tag:'Trending'},
{id:7,name:'Skincare Essentials Kit',category:'Beauty',price:1899,oldPrice:2800,discount:32,emoji:'🧴',tag:'Top rated'},
{id:8,name:'Ergonomic Office Chair',category:'Home & Living',price:18999,oldPrice:24999,discount:24,emoji:'🪑',tag:'Premium'},
{id:9,name:'Android Smartphone 128GB',category:'Mobiles & Tablets',price:34999,oldPrice:39999,discount:13,emoji:'📱',tag:'Top pick'},
{id:10,name:'Mechanical Gaming Keyboard',category:'Computing',price:5499,oldPrice:7500,discount:27,emoji:'⌨️',tag:'Gamer choice'},
{id:11,name:'Men Premium Cotton Kurta',category:'Fashion',price:2299,oldPrice:3200,discount:28,emoji:'👔',tag:'Seasonal'},
{id:12,name:'Women Everyday Crossbody Bag',category:'Fashion',price:1799,oldPrice:2600,discount:31,emoji:'👝',tag:'New arrival'},
{id:13,name:'LED Desk Lamp',category:'Home & Living',price:1599,oldPrice:2200,discount:27,emoji:'💡',tag:'Smart buy'},
{id:14,name:'Insulated Water Bottle',category:'Sports',price:999,oldPrice:1450,discount:31,emoji:'🥤',tag:'Daily essential'},
{id:15,name:'Kids Building Blocks Set',category:'Kids & Toys',price:2199,oldPrice:2999,discount:27,emoji:'🧸',tag:'Family pick'},
{id:16,name:'Wireless Power Bank 20000mAh',category:'Electronics',price:3999,oldPrice:5500,discount:27,emoji:'🔋',tag:'Popular'}
];
const services = [
{id:1,title:'Professional Logo & Brand Design',provider:'PixelCraft Studio',category:'Design',price:3500,rating:4.9,emoji:'🎨'},
{id:2,title:'WordPress Website Development',provider:'WebNest Solutions',category:'Development',price:12000,rating:4.8,emoji:'💻'},
{id:3,title:'SEO Website Audit',provider:'RankRise Digital',category:'Marketing',price:5000,rating:4.9,emoji:'📈'},
{id:4,title:'Product Photography',provider:'Lens & Light',category:'Photography',price:6500,rating:4.7,emoji:'📸'},
{id:5,title:'Home Electrical Repair',provider:'Faisalabad Electric Care',category:'Home services',price:1800,rating:4.8,emoji:'🔧'},
{id:6,title:'Math & Science Online Tutoring',provider:'LearnBridge Tutors',category:'Education',price:1500,rating:5.0,emoji:'📚'},
{id:7,title:'Short-Form Reels & TikTok Video Editing',provider:'MotionMint Studio',category:'Video',price:2500,rating:4.9,emoji:'🎬'},
{id:8,title:'Product Description & SEO Copywriting',provider:'WordWise PK',category:'Writing',price:1800,rating:4.8,emoji:'✍️'},
{id:9,title:'Social Media Management Starter Pack',provider:'SocialSpark Agency',category:'Marketing',price:7500,rating:4.7,emoji:'📲'},
{id:10,title:'Shopify Store Setup & Customization',provider:'CommerceCraft',category:'Development',price:15000,rating:4.9,emoji:'🛒'},
{id:11,title:'Professional CV & LinkedIn Profile',provider:'CareerLift',category:'Writing',price:2200,rating:4.8,emoji:'📄'},
{id:12,title:'Home Deep Cleaning Service',provider:'NeatNest Services',category:'Home services',price:4500,rating:4.7,emoji:'🧹'}
];
let orders=[];
app.get('/api/health',(req,res)=>res.json({ok:true,brand:'Leery',mode:'DEMO'}));
app.get('/api/products',(req,res)=>res.json(products));
app.get('/api/services',(req,res)=>res.json(services));
app.get('/api/orders',(req,res)=>res.json(orders));
app.post('/api/orders',(req,res)=>{const {items}=req.body||{};if(!Array.isArray(items)||!items.length)return res.status(400).json({error:'Cart is empty'});const order={id:'LY'+Date.now().toString().slice(-8),items,total:items.reduce((s,x)=>s+Number(x.price)*Number(x.qty),0),status:'Demo order received',createdAt:new Date().toISOString()};orders.unshift(order);res.status(201).json(order)});
app.post('/api/seller/products',(req,res)=>{const {name,category,price,stock}=req.body||{};if(!name||!category||!Number.isFinite(Number(price))||Number(price)<=0)return res.status(400).json({message:'Enter a valid product name, category and price.'});const p={id:Date.now(),name:String(name).slice(0,100),category:String(category).slice(0,60),price:Number(price),oldPrice:Number(price),discount:0,emoji:'📦',tag:'Seller demo',stock:Number(stock)||0};products.unshift(p);res.status(201).json({message:'Demo product added to the storefront for this running session.',product:p})});
app.post('/api/seller/services',(req,res)=>{const {title,category,price,provider}=req.body||{};if(!title||!category||!Number.isFinite(Number(price))||Number(price)<=0)return res.status(400).json({message:'Enter a valid service title, category and starting price.'});const s={id:Date.now(),title:String(title).slice(0,120),category:String(category).slice(0,60),price:Number(price),provider:String(provider||'New Leery Provider').slice(0,80),rating:0,emoji:'✨'};services.unshift(s);res.status(201).json({message:'Demo service added to Leery Services for this running session.',service:s})});
app.get('/services',(req,res)=>res.sendFile(path.join(__dirname,'public','services.html')));
app.get('/seller',(req,res)=>res.sendFile(path.join(__dirname,'public','seller.html')));
app.get('/seller-center',(req,res)=>res.redirect('/seller'));
const port=process.env.PORT||3000;app.listen(port,'0.0.0.0',()=>console.log('Leery running on '+port));