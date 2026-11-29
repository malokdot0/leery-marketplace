const express = require('express');
const path = require('path');
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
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
{id:24,name:'Yoga & Fitness Mat',category:'Sports',price:1799,oldPrice:2499,discount:28,emoji:'🧘',image:'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=640&q=85',tag:'Active life',rating:4.6,sold:302},
{id:25,name:'Everyday Pantry Essentials Bundle',category:'Groceries & Pets',price:2199,oldPrice:2899,discount:24,emoji:'🛒',image:'https://images.unsplash.com/photo-1542838132-92c53300491e?w=640&q=85',tag:'Demo listing',rating:4.7,sold:184},
{id:26,name:'Premium Cat Care Food Pack',category:'Groceries & Pets',price:1599,oldPrice:1999,discount:20,emoji:'🐾',image:'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=640&q=85',tag:'Demo listing',rating:4.8,sold:96},
{id:27,name:'Compact Baby Stroller',category:'Mother & Baby',price:12999,oldPrice:15999,discount:19,emoji:'👶',image:'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=640&q=85',tag:'Demo listing',rating:4.6,sold:72},
{id:28,name:'Universal Car Phone Holder',category:'Automotive & Motorbike',price:899,oldPrice:1299,discount:31,emoji:'🚗',image:'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=640&q=85',tag:'Demo listing',rating:4.5,sold:213}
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

const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false } : false, max: 5 });
const cookieName='leery_session';
function parseCookies(req){return Object.fromEntries((req.headers.cookie||'').split(';').map(v=>v.trim()).filter(Boolean).map(v=>{const i=v.indexOf('=');return [v.slice(0,i),decodeURIComponent(v.slice(i+1))]}))}
function setSession(res,user){const token=jwt.sign({id:user.id,email:user.email,role:user.role,name:user.name},process.env.JWT_SECRET,{expiresIn:'7d'});res.cookie(cookieName,token,{httpOnly:true,secure:true,sameSite:'lax',path:'/',maxAge:7*24*60*60*1000})}
function auth(req,res,next){try{const token=parseCookies(req)[cookieName];if(!token) return res.status(401).json({error:'Sign in to continue'});req.user=jwt.verify(token,process.env.JWT_SECRET);next()}catch(e){return res.status(401).json({error:'Your session expired. Please sign in again.'})}}
function sellerOnly(req,res,next){if(!req.user||req.user.role!=='seller')return res.status(403).json({error:'A seller account is required'});next()}
async function initDb(){
 if(!process.env.DATABASE_URL||!process.env.JWT_SECRET)throw new Error('DATABASE_URL and JWT_SECRET must be configured');
 await pool.query(`
 CREATE TABLE IF NOT EXISTS users(id BIGSERIAL PRIMARY KEY,name TEXT NOT NULL,email TEXT UNIQUE NOT NULL,password_hash TEXT NOT NULL,role TEXT NOT NULL CHECK(role IN ('buyer','seller')),created_at TIMESTAMPTZ DEFAULT NOW());
 CREATE TABLE IF NOT EXISTS catalog_products(id BIGINT PRIMARY KEY,data JSONB NOT NULL,seller_id BIGINT REFERENCES users(id));
 CREATE TABLE IF NOT EXISTS catalog_services(id BIGINT PRIMARY KEY,data JSONB NOT NULL,seller_id BIGINT REFERENCES users(id));
 CREATE TABLE IF NOT EXISTS orders(order_id TEXT PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id),items JSONB NOT NULL,total NUMERIC(12,2) NOT NULL,status TEXT NOT NULL,created_at TIMESTAMPTZ DEFAULT NOW());
 CREATE TABLE IF NOT EXISTS service_inquiries(id TEXT PRIMARY KEY,user_id BIGINT NOT NULL REFERENCES users(id),service_id BIGINT NOT NULL,service_title TEXT NOT NULL,customer_name TEXT NOT NULL,contact TEXT NOT NULL,brief TEXT NOT NULL,status TEXT NOT NULL,created_at TIMESTAMPTZ DEFAULT NOW());
 CREATE SEQUENCE IF NOT EXISTS catalog_product_id_seq START 1001;
 CREATE SEQUENCE IF NOT EXISTS catalog_service_id_seq START 1001;
 SELECT setval('catalog_product_id_seq',GREATEST(COALESCE((SELECT MAX(id)+1 FROM catalog_products),1001),1001),false);
 SELECT setval('catalog_service_id_seq',GREATEST(COALESCE((SELECT MAX(id)+1 FROM catalog_services),1001),1001),false);
 `);
 for(const p of products)await pool.query('INSERT INTO catalog_products(id,data) VALUES($1,$2) ON CONFLICT(id) DO NOTHING',[p.id,p]);
 for(const s of services)await pool.query('INSERT INTO catalog_services(id,data) VALUES($1,$2) ON CONFLICT(id) DO NOTHING',[s.id,s]);
}
async function listProducts(){const r=await pool.query('SELECT id,data FROM catalog_products ORDER BY id DESC');return r.rows.map(x=>({...x.data,id:Number(x.id)}))}
async function listServices(){const r=await pool.query('SELECT id,data FROM catalog_services ORDER BY id DESC');return r.rows.map(x=>({...x.data,id:Number(x.id)}))}


app.get('/api/health',async(req,res)=>{try{await pool.query('SELECT 1');res.json({ok:true,brand:'Leery',mode:'database',database:true})}catch(e){res.status(503).json({ok:false,database:false})}});
app.post('/api/auth/register',async(req,res)=>{try{const {name,email,password,role='buyer'}=req.body||{};if(!name||!String(name).trim()||String(name).trim().length>60||!/^\S+@\S+\.\S+$/.test(String(email||'').trim())||String(email).length>120||!password||String(password).length<10||String(password).length>128||!['buyer','seller'].includes(role))return res.status(400).json({error:'Enter your name, valid email, password (at least 10 characters) and account type'});const hash=await bcrypt.hash(String(password),12);const r=await pool.query('INSERT INTO users(name,email,password_hash,role) VALUES($1,$2,$3,$4) RETURNING id,name,email,role',[String(name).trim().slice(0,60),String(email).trim().toLowerCase(),hash,role]);setSession(res,r.rows[0]);res.status(201).json({user:r.rows[0]})}catch(e){res.status(e.code==='23505'?409:500).json({error:e.code==='23505'?'An account with this email already exists':'Could not create account'})}});
app.post('/api/auth/login',async(req,res)=>{try{const {email,password}=req.body||{};const r=await pool.query('SELECT id,name,email,role,password_hash FROM users WHERE email=$1',[String(email||'').trim().toLowerCase()]);if(!r.rowCount||!await bcrypt.compare(String(password||''),r.rows[0].password_hash))return res.status(401).json({error:'Email or password is incorrect'});const u=r.rows[0];setSession(res,u);res.json({user:{id:u.id,name:u.name,email:u.email,role:u.role}})}catch(e){res.status(500).json({error:'Could not sign in'})}});
app.get('/api/auth/me',auth,(req,res)=>res.json({user:req.user}));
app.post('/api/auth/logout',(req,res)=>{res.clearCookie(cookieName,{httpOnly:true,secure:true,sameSite:'lax',path:'/'});res.json({ok:true})});
app.get('/api/products',async(req,res)=>{try{res.json(await listProducts())}catch(e){res.status(503).json({error:'Catalogue temporarily unavailable'})}});
app.get('/api/services',async(req,res)=>{try{res.json(await listServices())}catch(e){res.status(503).json({error:'Services temporarily unavailable'})}});
app.get('/api/service-inquiries',auth,sellerOnly,async(req,res)=>{try{const r=await pool.query('SELECT i.id,i.service_id AS "serviceId",i.service_title AS "serviceTitle",i.customer_name AS "customerName",i.contact,i.brief,i.status,i.created_at AS "createdAt" FROM service_inquiries i JOIN catalog_services s ON s.id=i.service_id AND s.seller_id=$1 ORDER BY i.created_at DESC',[req.user.id]);res.json(r.rows)}catch(e){res.status(500).json({error:'Could not load enquiries'})}});
app.get('/api/seller/products',auth,sellerOnly,async(req,res)=>{try{const r=await pool.query('SELECT id,data FROM catalog_products WHERE seller_id=$1 ORDER BY id DESC',[req.user.id]);res.json(r.rows.map(x=>({...x.data,id:Number(x.id)})))}catch(e){res.status(500).json({error:'Could not load your products'})}});
app.get('/api/seller/services',auth,sellerOnly,async(req,res)=>{try{const r=await pool.query('SELECT id,data FROM catalog_services WHERE seller_id=$1 ORDER BY id DESC',[req.user.id]);res.json(r.rows.map(x=>({...x.data,id:Number(x.id)})))}catch(e){res.status(500).json({error:'Could not load your services'})}});
app.post('/api/service-inquiries',auth,async(req,res)=>{try{const {serviceId,customerName,contact,brief}=req.body||{};const service=(await listServices()).find(x=>Number(x.id)===Number(serviceId));if(!service)return res.status(404).json({error:'Service not found'});if(!customerName||!contact||!brief)return res.status(400).json({error:'Complete all enquiry fields'});const id='LQ'+Date.now().toString().slice(-7);const r=await pool.query('INSERT INTO service_inquiries(id,user_id,service_id,service_title,customer_name,contact,brief,status) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id,status,created_at AS "createdAt"',[id,req.user.id,service.id,service.title,String(customerName).slice(0,80),String(contact).slice(0,120),String(brief).slice(0,1000),'New enquiry']);res.status(201).json(r.rows[0])}catch(e){res.status(500).json({error:'Could not save enquiry'})}});
app.get('/api/orders',auth,sellerOnly,async(req,res)=>{try{const r=await pool.query("SELECT o.order_id AS id,o.items,o.total,o.status,o.created_at FROM orders o WHERE EXISTS (SELECT 1 FROM jsonb_array_elements(o.items) item JOIN catalog_products p ON p.id=(item->>'id')::bigint WHERE p.seller_id=$1) ORDER BY o.created_at DESC",[req.user.id]);res.json(r.rows)}catch(e){res.status(500).json({error:'Could not load orders'})}});
app.post('/api/orders',auth,async(req,res)=>{try{const {items}=req.body||{};if(!Array.isArray(items)||!items.length)return res.status(400).json({error:'Cart is empty'});const catalog=await listProducts();const clean=items.map(x=>{const p=catalog.find(y=>Number(y.id)===Number(x.id));const qty=Math.max(1,Math.min(99,Math.floor(Number(x.qty)||1)));if(!p)throw new Error('A product in your cart is no longer available');return {id:p.id,name:p.name,price:Number(p.price),qty}});const total=clean.reduce((s,x)=>s+x.price*x.qty,0);const id='LY'+Date.now().toString().slice(-8);await pool.query('INSERT INTO orders(order_id,user_id,items,total,status) VALUES($1,$2,$3,$4,$5)',[id,req.user.id,clean,total,'Demo order · payment not collected']);res.status(201).json({id,items:clean,total,status:'Demo order recorded'})}catch(e){res.status(400).json({error:e.message||'Could not place order'})}});
app.post('/api/seller/products',auth,sellerOnly,async(req,res)=>{try{const {name,category,price,stock}=req.body||{};if(!name||!category||!Number.isFinite(Number(price))||Number(price)<=0)return res.status(400).json({message:'Enter a valid product name, category and price.'});const r=await pool.query("INSERT INTO catalog_products(id,data,seller_id) VALUES(nextval('catalog_product_id_seq'),$1,$2) RETURNING id",[{name:String(name).slice(0,100),category:String(category).slice(0,60),price:Number(price),oldPrice:Number(price),discount:0,emoji:'📦',tag:'Seller listing',stock:Number(stock)||0},req.user.id]);const p={id:Number(r.rows[0].id),name,category,price:Number(price),oldPrice:Number(price),discount:0,emoji:'📦',tag:'Seller listing',stock:Number(stock)||0};await pool.query('UPDATE catalog_products SET data=$1 WHERE id=$2',[p,p.id]);res.status(201).json({message:'Product saved to the shared catalogue.',product:p})}catch(e){res.status(500).json({message:'Could not save product'})}});
app.post('/api/seller/services',auth,sellerOnly,async(req,res)=>{try{const {title,category,price,provider}=req.body||{};if(!title||!category||!Number.isFinite(Number(price))||Number(price)<=0)return res.status(400).json({message:'Enter a valid service title, category and starting price.'});const r=await pool.query("INSERT INTO catalog_services(id,data,seller_id) VALUES(nextval('catalog_service_id_seq'),$1,$2) RETURNING id",[{title:String(title).slice(0,120),category:String(category).slice(0,60),price:Number(price),provider:String(provider||req.user.name).slice(0,80),rating:0,emoji:'✨'},req.user.id]);const item={id:Number(r.rows[0].id),title,category,price:Number(price),provider:String(provider||req.user.name),rating:0,emoji:'✨'};await pool.query('UPDATE catalog_services SET data=$1 WHERE id=$2',[item,item.id]);res.status(201).json({message:'Service saved to the shared services marketplace.',service:item})}catch(e){res.status(500).json({message:'Could not save service'})}});
app.get('/products',(req,res)=>res.sendFile(path.join(__dirname,'public','products.html')));
app.get('/product/:id',(req,res)=>res.sendFile(path.join(__dirname,'public','product.html')));
app.get('/checkout',(req,res)=>res.sendFile(path.join(__dirname,'public','checkout.html')));
app.get('/services',(req,res)=>res.sendFile(path.join(__dirname,'public','services.html')));
app.get('/service/:id',(req,res)=>res.sendFile(path.join(__dirname,'public','service.html')));
app.get('/seller',(req,res)=>res.sendFile(path.join(__dirname,'public','seller.html')));
app.get('/seller/products',(req,res)=>res.sendFile(path.join(__dirname,'public','seller-products.html')));
app.get('/seller/services',(req,res)=>res.sendFile(path.join(__dirname,'public','seller-services.html')));
app.get('/seller-center',(req,res)=>res.redirect('/seller'));
const port=process.env.PORT||3000;initDb().then(()=>app.listen(port,'0.0.0.0',()=>console.log('Leery database ready on '+port))).catch(e=>{console.error('Database startup failed',e.message);process.exit(1)});