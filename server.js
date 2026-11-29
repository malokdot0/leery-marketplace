const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({limit:'1mb'}));
app.use(express.static(path.join(__dirname,'public')));
const products = [
{id:1,name:'Studio Wireless Over-Ear Headphones',category:'Electronics',price:3499,oldPrice:5999,discount:42,emoji:'🎧',image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=640&q=85',tag:'Best seller',rating:4.8,sold:1240},
{id:2,name:'Minimal Smart Watch with Silicone Strap',category:'Electronics',price:4299,oldPrice:6999,discount:39,emoji:'⌚',image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=640&q=85',tag:'Hot deal',rating:4.7,sold:892},
{id:3,name:'Everyday Running Sneakers',category:'Fashion',price:2899,oldPrice:4500,discount:36,emoji:'👟',image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=640&q=85',tag:'Popular',rating:4.6,sold:2140},
{id:4,name:'Classic Structured Leather Handbag',category:'Fashion',price:3199,oldPrice:5200,discount:38,emoji:'👜',image:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=640&q=85',tag:'New',rating:4.8,sold:568},
{id:5,name:'Ceramic Coffee Mug Set of Two',category:'Home & Living',price:1199,oldPrice:1800,discount:33,emoji:'☕',image:'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=640&q=85',tag:'Value pick',rating:4.7,sold:775},
{id:6,name:'Portable Personal Blender',category:'Home & Living',price:2499,oldPrice:3900,discount:36,emoji:'🥤',image:'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=640&q=85',tag:'Trending',rating:4.5,sold:441},
{id:7,name:'Daily Skincare Essentials Set',category:'Beauty',price:1899,oldPrice:2800,discount:32,emoji:'🧴',image:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=640&q=85',tag:'Top rated',rating:4.9,sold:1930},
{id:8,name:'Modern Ergonomic Office Chair',category:'Home & Living',price:18999,oldPrice:24999,discount:24,emoji:'🪑',image:'https://images.unsplash.com/photo-1505843490701-5be5d1b7e5c4?w=640&q=85',tag:'Premium',rating:4.6,sold:186},
{id:9,name:'Android Smartphone 128GB',category:'Mobiles & Tablets',price:34999,oldPrice:39999,discount:13,emoji:'📱',image:'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=640&q=85',tag:'Top pick',rating:4.7,sold:654},
{id:10,name:'Mechanical Gaming Keyboard',category:'Computing',price:5499,oldPrice:7500,discount:27,emoji:'⌨️',image:'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=640&q=85',tag:'Gamer choice',rating:4.8,sold:388},
{id:11,name:'Men Premium Cotton Kurta',category:'Fashion',price:2299,oldPrice:3200,discount:28,emoji:'👔',image:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=640&q=85',tag:'Seasonal',rating:4.6,sold:718},
{id:12,name:'Women Everyday Crossbody Bag',category:'Fashion',price:1799,oldPrice:2600,discount:31,emoji:'👝',image:'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=640&q=85',tag:'New arrival',rating:4.7,sold:511},
{id:13,name:'Contemporary LED Desk Lamp',category:'Home & Living',price:1599,oldPrice:2200,discount:27,emoji:'💡',image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=640&q=85',tag:'Smart buy',rating:4.5,sold:342},
{id:14,name:'Insulated Stainless Steel Bottle',category:'Sports',price:999,oldPrice:1450,discount:31,emoji:'🥤',image:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=640&q=85',tag:'Daily essential',rating:4.7,sold:1322},
{id:15,name:'Kids Creative Building Blocks',category:'Kids & Toys',price:2199,oldPrice:2999,discount:27,emoji:'🧸',image:'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=640&q=85',tag:'Family pick',rating:4.8,sold:624},
{id:16,name:'Fast Charge 20000mAh Power Bank',category:'Electronics',price:3999,oldPrice:5500,discount:27,emoji:'🔋',image:'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=640&q=85',tag:'Popular',rating:4.6,sold:1004},
{id:17,name:'Premium Wireless Earbuds',category:'Electronics',price:2599,oldPrice:3999,discount:35,emoji:'🎵',image:'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=640&q=85',tag:'Top deal',rating:4.7,sold:945},
{id:18,name:'Classic UV Sunglasses',category:'Fashion',price:1499,oldPrice:2300,discount:35,emoji:'🕶️',image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=640&q=85',tag:'Trending',rating:4.5,sold:431},
{id:19,name:'Professional Digital Camera',category:'Electronics',price:58999,oldPrice:64999,discount:9,emoji:'📷',image:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=640&q=85',tag:'Creator pick',rating:4.9,sold:96},
{id:20,name:'Soft Cotton Bedding Set',category:'Home & Living',price:4299,oldPrice:5999,discount:28,emoji:'🛏️',image:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=640&q=85',tag:'Home favourite',rating:4.7,sold:257},
{id:21,name:'Minimalist Perfume Gift Set',category:'Beauty',price:2799,oldPrice:3900,discount:28,emoji:'🌸',image:'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=640&q=85',tag:'Gift pick',rating:4.8,sold:671},
{id:22,name:'Compact Air Fryer 4L',category:'Home & Living',price:14999,oldPrice:17999,discount:17,emoji:'🍟',image:'https://images.unsplash.com/photo-1648132616795-2b39e7a1c1aa?w=640&q=85',tag:'Kitchen deal',rating:4.6,sold:128},
{id:23,name:'Everyday Laptop Backpack',category:'Fashion',price:2499,oldPrice:3499,discount:29,emoji:'🎒',image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=640&q=85',tag:'Work & travel',rating:4.7,sold:835},
{id:24,name:'Yoga & Fitness Mat',category:'Sports',price:1799,oldPrice:2499,discount:28,emoji:'🧘',image:'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=640&q=85',tag:'Active life',rating:4.6,sold:302}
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
let serviceRequests=[];
app.get('/api/health',(req,res)=>res.json({ok:true,brand:'Leery',mode:'DEMO'}));
app.get('/api/products',(req,res)=>res.json(products));
app.get('/api/services',(req,res)=>res.json(services));
app.get('/api/service-inquiries',(req,res)=>res.json(serviceRequests));
app.post('/api/service-inquiries',(req,res)=>{const {serviceId,customerName,contact,brief}=req.body||{};const service=services.find(x=>Number(x.id)===Number(serviceId));if(!service)return res.status(404).json({error:'Service not found'});if(!customerName||!contact||!brief)return res.status(400).json({error:'Complete all enquiry fields'});const inquiry={id:'LQ'+Date.now().toString().slice(-7),serviceId:service.id,serviceTitle:service.title,customerName:String(customerName).slice(0,80),contact:String(contact).slice(0,120),brief:String(brief).slice(0,1000),status:'Demo enquiry received',createdAt:new Date().toISOString()};serviceRequests.unshift(inquiry);res.status(201).json(inquiry)});
app.get('/api/orders',(req,res)=>res.json(orders));
app.post('/api/orders',(req,res)=>{const {items}=req.body||{};if(!Array.isArray(items)||!items.length)return res.status(400).json({error:'Cart is empty'});const order={id:'LY'+Date.now().toString().slice(-8),items,total:items.reduce((s,x)=>s+Number(x.price)*Number(x.qty),0),status:'Demo order received',createdAt:new Date().toISOString()};orders.unshift(order);res.status(201).json(order)});
app.post('/api/seller/products',(req,res)=>{const {name,category,price,stock}=req.body||{};if(!name||!category||!Number.isFinite(Number(price))||Number(price)<=0)return res.status(400).json({message:'Enter a valid product name, category and price.'});const p={id:Date.now(),name:String(name).slice(0,100),category:String(category).slice(0,60),price:Number(price),oldPrice:Number(price),discount:0,emoji:'📦',tag:'Seller demo',stock:Number(stock)||0};products.unshift(p);res.status(201).json({message:'Demo product added to the storefront for this running session.',product:p})});
app.post('/api/seller/services',(req,res)=>{const {title,category,price,provider}=req.body||{};if(!title||!category||!Number.isFinite(Number(price))||Number(price)<=0)return res.status(400).json({message:'Enter a valid service title, category and starting price.'});const s={id:Date.now(),title:String(title).slice(0,120),category:String(category).slice(0,60),price:Number(price),provider:String(provider||'New Leery Provider').slice(0,80),rating:0,emoji:'✨'};services.unshift(s);res.status(201).json({message:'Demo service added to Leery Services for this running session.',service:s})});
app.get('/product/:id',(req,res)=>res.sendFile(path.join(__dirname,'public','product.html')));
app.get('/checkout',(req,res)=>res.sendFile(path.join(__dirname,'public','checkout.html')));
app.get('/services',(req,res)=>res.sendFile(path.join(__dirname,'public','services.html')));
app.get('/service/:id',(req,res)=>res.sendFile(path.join(__dirname,'public','service.html')));
app.get('/seller',(req,res)=>res.sendFile(path.join(__dirname,'public','seller.html')));
app.get('/seller/products',(req,res)=>res.sendFile(path.join(__dirname,'public','seller-products.html')));
app.get('/seller/services',(req,res)=>res.sendFile(path.join(__dirname,'public','seller-services.html')));
app.get('/seller-center',(req,res)=>res.redirect('/seller'));
const port=process.env.PORT||3000;app.listen(port,'0.0.0.0',()=>console.log('Leery running on '+port));