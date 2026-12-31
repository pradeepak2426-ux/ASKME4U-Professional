import { useState, useEffect, useRef } from "react";
import {wa,orderSound,callBtn,waBtn} from "./features.jsx";
const UPI="9008193764@ybl";
const ADMIN_PASS="askme4u123";
const CATS=["All","Hotel","Kirana","Grocery","Cloth","Footwear","Electronics","Medical","Beauty","Toys","Home","Books","Other"];
const CAT_LABEL={All:"All",Hotel:"Hotel",Kirana:"Kirana",Grocery:"Bakery / Grocery",Cloth:"Fashion",Footwear:"Footwear",Electronics:"Electronics",Medical:"Medicine",Beauty:"Beauty",Toys:"Toys",Home:"Home Items",Books:"Books",Other:"Mobile"};
const CAT_SUB={Hotel:"Hotels & Food",Kirana:"Daily Needs",Grocery:"Fresh Items",Cloth:"Dress & Fashion",Footwear:"Shoes & Chappal",Electronics:"TV, Fan, Fridge",Medical:"Health Care",Beauty:"Cosmetics",Toys:"Kids Toys",Home:"Mane Items",Books:"Books & Stationery",Other:"Phones & Accessories",All:"Ella Shop"};
const CAT_IMG={
 All:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop",
 Hotel:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&auto=format&fit=crop",
 Kirana:"https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&auto=format&fit=crop",
 Grocery:"https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&auto=format&fit=crop",
 Cloth:"https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&auto=format&fit=crop",
 Footwear:"https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&auto=format&fit=crop",
 Electronics:"https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&auto=format&fit=crop",
 Medical:"https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&auto=format&fit=crop",
 Beauty:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&auto=format&fit=crop",
 Toys:"https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&auto=format&fit=crop",
 Home:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&auto=format&fit=crop",
 Books:"https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&auto=format&fit=crop",
 Other:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop"};
const SUGGEST=["men shirts","mens watch","mens sandals","mens shoes","mens jacket","mens slipper","mens wallet","women saree","chicken biryani","masala dosa","rice","atta","sugar","sunflower oil","onion","tomato","milk","mobile phone","led tv","ceiling fan","sports shoes","face cream","toy car","cooker","notebook","paracetamol"];
const PRESET=[
 {name:"Akki Rice",qtyText:"1kg",category:"Kirana",emoji:"🍚"},{name:"Atta",qtyText:"1kg",category:"Kirana",emoji:"🌾"},
 {name:"Sakkare Sugar",qtyText:"1kg",category:"Kirana",emoji:"🧂"},{name:"Sunflower Enne Oil",qtyText:"1L",category:"Kirana",emoji:"🛢️"},
 {name:"Biscuit",qtyText:"1 Packet",category:"Kirana",emoji:"🍪"},{name:"Soap",qtyText:"100g",category:"Kirana",emoji:"🧼"},
 {name:"Onion Eerulli",qtyText:"1kg",category:"Grocery",emoji:"🧅"},{name:"Tomato",qtyText:"1kg",category:"Grocery",emoji:"🍅"},
 {name:"Milk Haalu",qtyText:"500ml",category:"Grocery",emoji:"🥛"},{name:"Men Shirts",qtyText:"L Size",category:"Cloth",emoji:"👔"},
 {name:"T-Shirt",qtyText:"L Size",category:"Cloth",emoji:"👕"},{name:"Saree",qtyText:"Free Size",category:"Cloth",emoji:"🥻"},
 {name:"Sports Shoes",qtyText:"8 Size",category:"Footwear",emoji:"👟"},{name:"LED TV",qtyText:"32 inch",category:"Electronics",emoji:"📺"},
 {name:"Chicken Biryani",qtyText:"1 Plate",category:"Hotel",emoji:"🍗"},{name:"Masala Dosa",qtyText:"1",category:"Hotel",emoji:"🥞"},
 {name:"Paracetamol",qtyText:"10 Tablet",category:"Medical",emoji:"💊"},{name:"Face Cream",qtyText:"50g",category:"Beauty",emoji:"🧴"},
 {name:"Toy Car",qtyText:"1",category:"Toys",emoji:"🚗"},{name:"Cooker",qtyText:"3L",category:"Home",emoji:"🍲"},
 {name:"Notebook",qtyText:"200 Page",category:"Books",emoji:"📓"}];
const DEMO_SELLERS=[
 {id:1,shop:"Fresh Kirana Store",phone:"9000000001",pass:"1234",category:"Kirana",lat:0,lng:0},
 {id:2,shop:"Trendy Fashion Point",phone:"9000000002",pass:"1234",category:"Cloth",lat:0,lng:0},
 {id:3,shop:"Hotel Biryani House",phone:"9000000003",pass:"1234",category:"Hotel",lat:0,lng:0},
 {id:4,shop:"Daily Grocery Mart",phone:"9000000004",pass:"1234",category:"Grocery",lat:0,lng:0},
 {id:5,shop:"City Medical Store",phone:"9000000005",pass:"1234",category:"Medical",lat:0,lng:0},
 {id:6,shop:"Mobile World",phone:"9000000006",pass:"1234",category:"Other",lat:0,lng:0},
 {id:7,shop:"Style Footwear",phone:"9000000007",pass:"1234",category:"Footwear",lat:0,lng:0},
 {id:8,shop:"Smart Electronics",phone:"9000000008",pass:"1234",category:"Electronics",lat:0,lng:0},
 {id:9,shop:"Glow Beauty Store",phone:"9000000009",pass:"1234",category:"Beauty",lat:0,lng:0},
 {id:10,shop:"Kids Toy World",phone:"9000000010",pass:"1234",category:"Toys",lat:0,lng:0},
 {id:11,shop:"Home Needs Store",phone:"9000000011",pass:"1234",category:"Home",lat:0,lng:0},
 {id:12,shop:"Book House",phone:"9000000012",pass:"1234",category:"Books",lat:0,lng:0}];
const DEMO_PRODUCTS=[
 {id:1,sellerId:1,shop:"Fresh Kirana Store",name:"Rice",qtyText:"5kg",price:299,category:"Kirana",offer:"none",img:"",barcode:"",emoji:"🍚"},
 {id:2,sellerId:2,shop:"Trendy Fashion Point",name:"Men Shirts",qtyText:"L Size",price:450,category:"Cloth",offer:"20",img:"https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop",barcode:"",emoji:"👔"},
 {id:19,sellerId:2,shop:"Trendy Fashion Point",name:"Men Shirts Checked",qtyText:"XL Size",price:399,category:"Cloth",offer:"10",img:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop",barcode:"",emoji:"👔"},
 {id:20,sellerId:2,shop:"Trendy Fashion Point",name:"T-Shirt",qtyText:"L Size",price:499,category:"Cloth",offer:"bogo",img:"",barcode:"",emoji:"👕"},
 {id:3,sellerId:3,shop:"Hotel Biryani House",name:"Chicken Biryani",qtyText:"1 Plate",price:199,category:"Hotel",offer:"10",img:"",barcode:"",emoji:"🍗"},
 {id:4,sellerId:3,shop:"Hotel Biryani House",name:"Masala Dosa",qtyText:"1",price:79,category:"Hotel",offer:"none",img:"",barcode:"",emoji:"🥞"},
 {id:5,sellerId:4,shop:"Daily Grocery Mart",name:"Onion Eerulli",qtyText:"1kg",price:45,category:"Grocery",offer:"none",img:"",barcode:"",emoji:"🧅"},
 {id:6,sellerId:4,shop:"Daily Grocery Mart",name:"Tomato",qtyText:"1kg",price:40,category:"Grocery",offer:"20",img:"",barcode:"",emoji:"🍅"},
 {id:7,sellerId:1,shop:"Fresh Kirana Store",name:"Sunflower Enne Oil",qtyText:"1L",price:145,category:"Kirana",offer:"10",img:"",barcode:"",emoji:"🛢️"},
 {id:8,sellerId:2,shop:"Trendy Fashion Point",name:"Saree",qtyText:"Free Size",price:899,category:"Cloth",offer:"20",img:"",barcode:"",emoji:"🥻"},
 {id:9,sellerId:5,shop:"City Medical Store",name:"Paracetamol",qtyText:"10 Tablet",price:30,category:"Medical",offer:"none",img:"",barcode:"",emoji:"💊"},
 {id:10,sellerId:6,shop:"Mobile World",name:"Mobile Phone",qtyText:"128GB",price:9999,category:"Other",offer:"10",img:"",barcode:"",emoji:"📱"},
 {id:11,sellerId:7,shop:"Style Footwear",name:"Sports Shoes Mens Shoes",qtyText:"8 Size",price:999,category:"Footwear",offer:"20",img:"",barcode:"",emoji:"👟"},
 {id:12,sellerId:8,shop:"Smart Electronics",name:"LED TV",qtyText:"32 inch",price:12999,category:"Electronics",offer:"10",img:"",barcode:"",emoji:"📺"},
 {id:14,sellerId:9,shop:"Glow Beauty Store",name:"Face Cream",qtyText:"50g",price:199,category:"Beauty",offer:"bogo",img:"",barcode:"",emoji:"🧴"},
 {id:15,sellerId:10,shop:"Kids Toy World",name:"Toy Car",qtyText:"1",price:299,category:"Toys",offer:"none",img:"",barcode:"",emoji:"🚗"},
 {id:16,sellerId:11,shop:"Home Needs Store",name:"Cooker",qtyText:"3L",price:1199,category:"Home",offer:"20",img:"",barcode:"",emoji:"🍲"},
 {id:17,sellerId:12,shop:"Book House",name:"Notebook",qtyText:"200 Page",price:60,category:"Books",offer:"none",img:"",barcode:"",emoji:"📓"},
 {id:18,sellerId:4,shop:"Daily Grocery Mart",name:"Milk Haalu",qtyText:"500ml",price:28,category:"Grocery",offer:"none",img:"",barcode:"",emoji:"🥛"}];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
function dist(a,b,c,d){if(!a||!c)return 1;const R=6371,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180;const h=Math.sin(x/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)**2;return R*2*Math.asin(Math.sqrt(h))}
function lineCalc(p,q){let gross=p.price*q,disc=0;if(p.offer==="bogo")disc=Math.floor(q/2)*p.price;if(p.offer==="10")disc=Math.round(gross*.1);if(p.offer==="20")disc=Math.round(gross*.2);return{gross,disc,net:gross-disc}}
function printBill(o){
 const w=window.open("","_blank");
 const rows=o.items.map(i=>`<tr><td>${i.name} ${i.qtyText||""} x${i.qty}</td><td align="right">₹${i.gross}</td></tr>`).join("");
 const pay=o.paid?`<h2>✅ PAID</h2>`:`<h2>💵 CASH ON DELIVERY</h2><h3>Collect: ₹${o.total}</h3>`;
 w.document.write(`<html><head><style>@page{size:58mm auto;margin:2mm}body{font-family:monospace;width:54mm;font-size:12px}table{width:100%}h3,h2,p{text-align:center;margin:3px}</style></head><body><h3>${o.shop}</h3><p>ASKME4U Invoice</p><p>${o.id}<br>${o.date}</p><hr><table>${rows}</table><hr><table><tr><td>Product</td><td align="right">₹${o.productTotal}</td></tr><tr><td>Delivery</td><td align="right">₹${o.delivery}</td></tr><tr><td><b>TOTAL</b></td><td align="right"><b>₹${o.total}</b></td></tr></table><hr>${pay}<hr><p style="text-align:left">${o.customer}<br>${o.phone}<br>${o.address}<br>${o.status}</p><p>Thank You!</p><script>window.print()</script></body></html>`);
 w.document.close();
}
export default function App(){
 const [view,setView]=useState("home"),[cat,setCat]=useState("All"),[search,setSearch]=useState(""),[catSearch,setCatSearch]=useState("");
 const [sellers,setSellers]=useState(()=>load("ask4_sellers",DEMO_SELLERS));
 const [dboys,setDboys]=useState(()=>load("ask3_dboys",[]));
 const [customers,setCustomers]=useState(()=>load("ask3_customers",[]));
 const [products,setProducts]=useState(()=>load("ask4_products",DEMO_PRODUCTS));
 const [orders,setOrders]=useState(()=>load("ask3_orders",[])),[catalog,setCatalog]=useState(()=>load("ask3_catalog",[]));
const [settlements,setSettlements]=useState(()=>load("ask4_settlements",[]));
useEffect(()=>save("ask4_settlements",settlements),[settlements]);
const paidTo=(type,id)=>settlements.filter(s=>s.type===type&&s.refId===id).reduce((a,s)=>a+s.amount,0);
const paySettlement=(type,id,name,bal)=>{const a=Number(prompt(name+" ge eshtu pay madthira? Balance ₹"+bal,bal));if(a>0)setSettlements([{id:Date.now(),type,refId:id,amount:a,date:new Date().toLocaleString()},...settlements])}; 
 const [cart,setCart]=useState({}),[seller,setSeller]=useState(null),[dboy,setDboy]=useState(null),[customer,setCustomer]=useState(null);
 const [admin,setAdmin]=useState(false),[adminPass,setAdminPass]=useState(""),[shopPage,setShopPage]=useState(null);
 const [productPage,setProductPage]=useState(null),[sort,setSort]=useState("popular"),[selSize,setSelSize]=useState("L"),[selColor,setSelColor]=useState("Green");
 const [imgResults,setImgResults]=useState([]),[imgMsg,setImgMsg]=useState("");
 const [sf,setSf]=useState({shop:"",phone:"",pass:"",category:"Kirana",lat:0,lng:0}),[df,setDf]=useState({name:"",phone:"",pass:""});
 const [custF,setCustF]=useState({name:"",phone:"",pass:"",address:""});
 const [reset,setReset]=useState({phone:"",newPass:""});
 const [pf,setPf]=useState({name:"",qtyText:"",price:"",category:"Kirana",offer:"none",img:"",barcode:"",emoji:"🛒"});
 const [cf,setCf]=useState({name:"",phone:"",address:"",lat:0,lng:0}),[payMethod,setPayMethod]=useState("cod");
 const [trackPhone,setTrackPhone]=useState(""),[lastOrder,setLastOrder]=useState(null),[scanMsg,setScanMsg]=useState("");
 const [billItems,setBillItems]=useState([]),[billMsg,setBillMsg]=useState("");
 const videoRef=useRef(null),watchRef=useRef(null);
 const prevOrders=useRef(null);
useEffect(()=>{if(!prevOrders.current){prevOrders.current=orders;return}
 orders.forEach(o=>{const old=prevOrders.current.find(x=>x.id===o.id);
  const mine=(seller&&o.sellerId===seller.id)||(dboy&&o.deliveryBoyId===dboy.id)||admin;
  if(mine&&(!old||old.status!==o.status)){try{orderSound()}catch(e){}
   if(navigator.vibrate)navigator.vibrate([400,200,400,200,600]);
   alert((!old?"🔔 Hosa Order! ":"🔔 Order Update: "+o.status+"\n")+o.id+" ₹"+o.total)}});
 prevOrders.current=orders},[orders]);
 useEffect(()=>save("ask4_sellers",sellers),[sellers]);useEffect(()=>save("ask3_dboys",dboys),[dboys]);
 useEffect(()=>save("ask3_customers",customers),[customers]);
 useEffect(()=>save("ask4_products",products),[products]);useEffect(()=>save("ask3_orders",orders),[orders]);
 useEffect(()=>save("ask3_catalog",catalog),[catalog]);
 const gps=fn=>navigator.geolocation.getCurrentPosition(p=>fn(p.coords.latitude,p.coords.longitude),()=>alert("GPS Allow madi"));
 const cartItems=Object.entries(cart).map(([id,qty])=>{const p=products.find(x=>x.id==id);return p?{...p,qty,...lineCalc(p,qty)}:null}).filter(Boolean);
 const gross=cartItems.reduce((s,i)=>s+i.gross,0),discount=cartItems.reduce((s,i)=>s+i.disc,0),productTotal=gross-discount;
 const firstSeller=sellers.find(s=>s.id===cartItems[0]?.sellerId);
 const km=cf.lat&&firstSeller?.lat?dist(cf.lat,cf.lng,firstSeller.lat,firstSeller.lng):1;
 const delivery=cartItems.length?(productTotal>=499?0:km<=2?20:km<=5?40:60):0,total=productTotal+delivery;
 const words=search.toLowerCase().split(/\s+/).filter(Boolean);
 const shown=products.filter(p=>(cat==="All"||p.category===cat)&&(!words.length||words.some(w=>(p.name+" "+p.shop+" "+p.category+" "+CAT_LABEL[p.category]).toLowerCase().includes(w))));
 const sorted=[...shown].sort((a,b)=>sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:b.id-a.id);
 const suggestions=search?[...new Set([...SUGGEST,...products.map(p=>p.name.toLowerCase())])].filter(s=>s.toLowerCase().includes(search.toLowerCase())).slice(0,8):[];
 const searchSellers=[...new Set(shown.map(p=>p.shop))];
 const updOrder=(id,patch)=>setOrders(prev=>prev.map(o=>o.id===id?{...o,...patch}:o));
 function doSearch(term){setSearch(term);setCat("All");setView("results");window.scrollTo(0,0)}
 function openShop(s){setShopPage(s);setView("shop");window.scrollTo(0,0)}
 function openProductShop(p){const s=sellers.find(x=>x.id===p.sellerId)||{id:p.sellerId,shop:p.shop,category:p.category,phone:""};openShop(s)}
 function openProduct(p){setProductPage(p);setView("product");window.scrollTo(0,0)}
 async function searchImages(name){
  const q=(name||pf.name).trim();if(q.length<2)return alert("Product name type madi");
  setImgMsg("🔍 Photo hudkuta ide...");setImgResults([]);
  const local=products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase().split(" ")[0])).map(p=>p.img||CAT_IMG[p.category]);
  try{
   const url=`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}%20filetype:bitmap&gsrnamespace=6&gsrlimit=500&prop=imageinfo&iiprop=url&iiurlwidth=500&format=json&origin=*`;
   const j=await(await fetch(url)).json();
   const imgs=Object.values(j.query?.pages||{}).map(p=>p.imageinfo?.[0]?.thumburl||p.imageinfo?.[0]?.url).filter(Boolean);
   const all=[...new Set([...local,...imgs])].slice(0,500);
   setImgResults(all);setImgMsg(all.length?"👇 Photo click madi select madi":"Photo siglilla, bere name try madi");
  }catch{setImgResults([...new Set(local)]);setImgMsg(local.length?"👇 Photo select madi":"Internet problem, bere name try madi")}}
 function startTracking(o,name){updOrder(o.id,{status:"Out for Delivery",deliveryName:name});
  if(watchRef.current)navigator.geolocation.clearWatch(watchRef.current);
  watchRef.current=navigator.geolocation.watchPosition(p=>setOrders(prev=>prev.map(x=>x.id===o.id?{...x,dLat:p.coords.latitude,dLng:p.coords.longitude}:x)),()=>alert("GPS Allow madi"),{enableHighAccuracy:true});
  alert("🚴 Live tracking start!")}
 function deliver(o){if(!o.paid&&!o.cashCollected)return alert("Modalu cash collect madi ₹"+o.total);
  if(watchRef.current)navigator.geolocation.clearWatch(watchRef.current);updOrder(o.id,{status:"Delivered"});alert("✅ Delivered!")}
 function signup(){if(!sf.shop||sf.phone.length<10||!sf.pass)return alert("Shop, phone, password hakki");
  if(sellers.find(s=>s.phone===sf.phone))return alert("Already ide, Login madi");
  const s={...sf,id:Date.now()};setSellers([...sellers,s]);setSeller(s);setPf({...pf,category:sf.category});alert("Seller ready!")}
 function login(){const s=sellers.find(x=>x.phone===sf.phone&&x.pass===sf.pass);
  if(!s)return alert("Phone / password tappu");setSeller(s);setPf({...pf,category:s.category})}
 function sellerReset(){if(!sellers.find(s=>s.phone===reset.phone))return alert("Ee phone seller illa");
  if(reset.newPass.length<4)return alert("New password 4+ hakki");
  setSellers(sellers.map(s=>s.phone===reset.phone?{...s,pass:reset.newPass}:s));alert("✅ Seller password reset aaytu")}
 function dSignup(){if(!df.name||df.phone.length<10||!df.pass)return alert("Hesaru, phone, password hakki");
  if(dboys.find(s=>s.phone===df.phone))return alert("Already ide, Login madi");
  const d={...df,id:Date.now()};setDboys([...dboys,d]);setDboy(d);alert("Delivery Boy ready!")}
 function dLogin(){const d=dboys.find(x=>x.phone===df.phone&&x.pass===df.pass);if(!d)return alert("Phone / password tappu");setDboy(d)}
 function dReset(){if(!dboys.find(s=>s.phone===reset.phone))return alert("Ee phone delivery boy illa");
  if(reset.newPass.length<4)return alert("New password 4+ hakki");
  setDboys(dboys.map(s=>s.phone===reset.phone?{...s,pass:reset.newPass}:s));alert("✅ Delivery password reset aaytu")}
 function custSignup(){if(!custF.name||custF.phone.length<10||!custF.pass)return alert("Hesaru, phone, password hakki");
  if(customers.find(s=>s.phone===custF.phone))return alert("Already ide, Login madi");
  const c={...custF,id:Date.now()};setCustomers([...customers,c]);setCustomer(c);
  setCf({...cf,name:c.name,phone:c.phone,address:c.address});alert("✅ Customer ready!")}
 function custLogin(){const c=customers.find(x=>x.phone===custF.phone&&x.pass===custF.pass);
  if(!c)return alert("Phone / password tappu");setCustomer(c);setCf({...cf,name:c.name,phone:c.phone,address:c.address})}
 function custReset(){if(!customers.find(s=>s.phone===reset.phone))return alert("Ee phone customer illa");
  if(reset.newPass.length<4)return alert("New password 4+ hakki");
  setCustomers(customers.map(s=>s.phone===reset.phone?{...s,pass:reset.newPass}:s));alert("✅ Customer password reset aaytu")}
 function adminLogin(){if(adminPass===ADMIN_PASS){setAdmin(true);alert("✅ Admin Login aaytu")}else alert("❌ Password tappu")}
 async function lookupBarcode(code){if(!code)return;setScanMsg("Hudkuta ide...");
  const local=[...catalog,...products].find(c=>c.barcode===code);
  if(local){setPf({...pf,name:local.name,qtyText:local.qtyText||"",category:local.category||seller.category,img:local.img||"",emoji:local.emoji||"🛒",barcode:code,price:""});setScanMsg("✅ Siktu! Price hakki");searchImages(local.name);return}
  try{const j=await(await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json`)).json();
   if(j.status===1){const p=j.product;const nm=(p.brands?p.brands+" ":"")+(p.product_name||"");
    setPf({...pf,barcode:code,name:nm,qtyText:p.quantity||"",img:p.image_front_url||"",price:""});setScanMsg("✅ Siktu! Price hakki");searchImages(nm)}
   else{setPf({...pf,barcode:code});setScanMsg("Siglilla, product name type madi")}}catch{setPf({...pf,barcode:code});setScanMsg("Internet illa, product name type madi")}}
 async function scan(){if(!("BarcodeDetector" in window)){const c=prompt("Barcode number type madi");if(c)lookupBarcode(c.trim());return}
  try{const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
   videoRef.current.srcObject=stream;await videoRef.current.play();
   const det=new window.BarcodeDetector({formats:["ean_13","ean_8","upc_a","upc_e","code_128"]});setScanMsg("📷 Barcode torsuthiri...");
   const t=setInterval(async()=>{try{const codes=await det.detect(videoRef.current);
    if(codes.length){clearInterval(t);stream.getTracks().forEach(x=>x.stop());lookupBarcode(codes[0].rawValue)}}catch{}},500);
   setTimeout(()=>{clearInterval(t);stream.getTracks().forEach(x=>x.stop())},30000)}catch{alert("Camera Allow madi")}}
 async function billScan(file){if(!file)return;setBillMsg("🧾 Bill oduta ide...");
  try{if(!window.Tesseract)await new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";s.onload=res;s.onerror=rej;document.body.appendChild(s)});
   const r=await window.Tesseract.recognize(file,"eng");
   const items=r.data.text.split("\n").map(line=>{const m=line.trim().match(/^(.{3,}?)\s+(?:Rs\.?|₹)?\s*(\d+(?:\.\d{1,2})?)$/i);
    return m?{name:m[1].replace(/[^a-zA-Z0-9 ]/g,"").trim(),price:Number(m[2])}:null}).filter(x=>x&&x.name.length>2&&x.price>0);
   setBillItems(items);setBillMsg(items.length?"✅ "+items.length+" product siktu":"Siglilla, clear photo hakki")}catch{setBillMsg("Bill scan fail")}}
 function addBillItems(){const news=billItems.map((b,i)=>({id:Date.now()+i,sellerId:seller.id,shop:seller.shop,name:b.name,qtyText:"",price:b.price,category:seller.category,offer:"none",img:CAT_IMG[seller.category],barcode:"",emoji:"🧾"}));
  setProducts([...news,...products]);setBillItems([]);alert(news.length+" product add aaytu!")}
 function addProduct(){if(!pf.name||!pf.price)return alert("Product name mattu price hakki");
  const img=pf.img||CAT_IMG[pf.category];
  setProducts([{...pf,img,id:Date.now(),price:Number(pf.price),sellerId:seller.id,shop:seller.shop},...products]);
  if(pf.barcode&&!catalog.find(c=>c.barcode===pf.barcode))setCatalog([...catalog,{barcode:pf.barcode,name:pf.name,qtyText:pf.qtyText,category:pf.category,img,emoji:pf.emoji}]);
  setPf({name:"",qtyText:"",price:"",category:seller.category,offer:"none",img:"",barcode:"",emoji:"🛒"});
  setImgResults([]);setImgMsg("");alert("✅ Product add aaytu!")}
 function placeOrder(){if(!cartItems.length)return alert("Cart khali ide");
  if(!cf.name||cf.phone.length<10||!cf.address)return alert("Name, phone, address hakki");
  const paid=payMethod==="upi";
  const o={id:"ORD"+Date.now().toString().slice(-6),date:new Date().toLocaleString(),shop:cartItems[0].shop,sellerId:cartItems[0].sellerId,customer:cf.name,phone:cf.phone,address:cf.address,items:cartItems,gross,discount,productTotal,delivery,total,status:"Order Placed",paid,cashCollected:false,deliveryName:"",deliveryBoyId:null,dLat:0,dLng:0};
  setOrders([o,...orders]);setLastOrder(o);setCart({});setView("success")}
 const btn={padding:"10px 16px",margin:4,borderRadius:14,border:"1px solid #eee",background:"#fff",fontWeight:"bold",cursor:"pointer",boxSizing:"border-box"};
 const nav={background:"none",border:"none",fontWeight:"bold",fontSize:15,cursor:"pointer",padding:"7px 8px",color:"#14213d"};
 const inp={display:"block",width:"92%",maxWidth:560,padding:13,margin:"8px auto",borderRadius:12,border:"1px solid #ddd",fontSize:16,boxSizing:"border-box"};
 const card={background:"#fff",border:"1px solid #f0e6da",borderRadius:18,padding:14,margin:6,boxShadow:"0 4px 18px rgba(0,0,0,.07)",overflow:"hidden",boxSizing:"border-box"};
 const resetBox=fn=><div style={{...card,marginTop:24}}><h4>🔑 Password Reset</h4>
  <input style={inp} placeholder="Register phone number" onChange={e=>setReset({...reset,phone:e.target.value})}/>
  <input style={inp} type="password" placeholder="New password" onChange={e=>setReset({...reset,newPass:e.target.value})}/>
  <button style={{...btn,background:"#e91e63",color:"#fff",width:"95%"}} onClick={fn}>Password Reset Madi</button></div>;
 const payBadge=o=>o.paid?<div style={{background:"green",color:"#fff",padding:10,borderRadius:10,textAlign:"center",fontWeight:"bold",fontSize:20}}>✅ PAID</div>
  :<div style={{background:"red",color:"#fff",padding:10,borderRadius:10,textAlign:"center",fontWeight:"bold",fontSize:20}}>💵 CASH ON DELIVERY<br/>Collect: ₹{o.total}</div>;
 const productCard=p=>{const mrp=Math.round(p.price*1.8);return <div key={p.id} style={{...card,margin:0,padding:10}}>
  <div onClick={()=>openProduct(p)} style={{cursor:"pointer",position:"relative"}}>
   <img src={p.img||CAT_IMG[p.category]||CAT_IMG.All} style={{width:"100%",height:190,objectFit:"cover",borderRadius:12}}/>
   <span style={{position:"absolute",left:6,bottom:8,background:"green",color:"#fff",borderRadius:6,padding:"2px 7px",fontWeight:"bold",fontSize:13}}>4.{p.id%9} ★</span></div>
  <div onClick={()=>openProduct(p)} style={{cursor:"pointer"}}>
   <b>{p.shop}</b><div>{p.emoji} {p.name} {p.qtyText}</div>
   <div><span style={{color:"green",fontWeight:"bold"}}>↓{Math.round((1-p.price/mrp)*100)}%</span> <s>₹{mrp}</s> <b style={{fontSize:19}}>₹{p.price}</b></div>
   <small>Delivery by Tomorrow</small>
   {p.offer==="bogo"&&<div style={{color:"green",fontWeight:"bold"}}>🎁 Buy 1 Get 1</div>}
   {(p.offer==="10"||p.offer==="20")&&<div style={{color:"green",fontWeight:"bold"}}>🎁 {p.offer}% Off</div>}</div>
  <button style={{...btn,background:"linear-gradient(90deg,#243b9b,#ff6a00)",color:"#fff",width:"96%"}} onClick={()=>setCart({...cart,[p.id]:(cart[p.id]||0)+1})}>Add to Cart</button></div>};
 const shopCard=(s,i)=><div key={s.id} style={{...card,padding:0,margin:0}}>
  <div style={{position:"relative"}}><img src={CAT_IMG[s.category]||CAT_IMG.All} style={{width:"100%",height:190,objectFit:"cover"}}/>
   {i===0&&<span style={{position:"absolute",top:12,left:0,background:"#ff6a00",color:"#fff",fontWeight:"bold",padding:"5px 12px"}}>BESTSELLER</span>}</div>
  <div style={{padding:16}}><div style={{display:"flex",justifyContent:"space-between",gap:8}}><h3 style={{margin:0}}>{s.shop}</h3><span style={{color:"#ff8f00",fontWeight:"bold",whiteSpace:"nowrap"}}>★★★★★ 4.{5+i%4}</span></div>
   <p style={{color:"#555"}}>{CAT_LABEL[s.category]} • {CAT_SUB[s.category]} • Near You</p>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{color:"green",fontWeight:"bold"}}>● Open Now</span>
    <button style={{...btn,background:"linear-gradient(90deg,#243b9b,#e91e63,#ff6a00)",color:"#fff",borderRadius:22,padding:"10px 24px"}} onClick={()=>openShop(s)}>Order →</button></div>
  </div></div>;
 const orderCard=(o,who)=><div key={o.id} style={{...card,maxWidth:640,margin:"10px auto"}}>
  <b>{o.id}</b> {o.shop}<br/>{o.items?.map(i=>i.name+" x"+i.qty).join(", ")}<br/>{o.customer} {o.phone}<br/>{o.address}<br/>
  Total ₹{o.total} • <b>{o.status}</b>{o.deliveryName&&<div>🚴 {o.deliveryName}</div>}
  <div style={{margin:"8px 0"}}>{payBadge(o)}</div>
  {o.dLat>0&&<a href={`https://www.google.com/maps?q=${o.dLat},${o.dLng}`} target="_blank"><button style={{...btn,background:"#1565c0",color:"#fff"}}>🗺️ Live Location</button></a>}
  {who==="seller"&&<div><button style={btn} onClick={()=>updOrder(o.id,{status:"Accepted"})}>✅ Accept</button>
   <button style={btn} onClick={()=>updOrder(o.id,{status:"Packing"})}>📦 Packing</button>
   <select style={inp} value={o.deliveryBoyId||""} onChange={e=>{const d=dboys.find(x=>x.id==e.target.value);updOrder(o.id,{deliveryBoyId:d?d.id:null,deliveryName:d?d.name:"",status:d?"Assigned to Delivery Boy":o.status})}}>
    <option value="">🚴 Delivery Boy Select (illa Seller ne)</option>{dboys.map(d=><option key={d.id} value={d.id}>{d.name} - {d.phone}</option>)}</select>
   {!o.deliveryBoyId&&<button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={()=>startTracking(o,seller.shop+" (Seller)")}>🚴 Naanu Delivery Hogthini</button>}</div>}
  {(who==="seller"||who==="dboy")&&o.status==="Out for Delivery"&&<div>
   {!o.paid&&!o.cashCollected&&<button style={{...btn,background:"red",color:"#fff"}} onClick={()=>updOrder(o.id,{cashCollected:true})}>💵 Cash Collect ₹{o.total}</button>}
   <button style={{...btn,background:"green",color:"#fff"}} onClick={()=>deliver(o)}>✅ Delivered</button></div>}
  {who==="customer"&&callBtn((sellers.find(s=>s.id==o.sellerId||s.shop==o.shop||s.name==o.shop)||sellers[0]||{}).phone,"Call Seller")}{who==="customer"&&waBtn((sellers.find(s=>s.id==o.sellerId||s.shop==o.shop||s.name==o.shop)||sellers[0]||{}).phone,"ASKME4U Order "+o.id,"WhatsApp Seller")}{who==="customer"&&o.deliveryBoyId&&callBtn((dboys.find(d=>d.id==o.deliveryBoyId)||dboys[0]||{}).phone,"Call Delivery Boy")}{who!=="customer"&&callBtn(o.phone,"Call Customer")}{who!=="customer"&&waBtn(o.phone,"ASKME4U Order "+o.id+" Status: "+o.status+" Total Rs."+o.total,"WhatsApp Customer")}<button style={btn} onClick={()=>printBill(o)}>🖨️ Bill Print</button></div>;
 const searchBox=<div style={{position:"relative",maxWidth:560}}>
  <div style={{display:"flex",background:"#fff",borderRadius:14,padding:5,boxShadow:"0 6px 20px rgba(0,0,0,.12)",boxSizing:"border-box"}}>
   <input style={{flex:1,border:"none",outline:"none",padding:11,fontSize:15,minWidth:60}} placeholder="🔍 Search for Products, Shops and More" value={search}
    onChange={e=>setSearch(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doSearch(search)}/>
   {search&&<button style={{border:"none",background:"none",fontSize:18,cursor:"pointer"}} onClick={()=>setSearch("")}>✕</button>}
   <button style={{border:"none",background:"linear-gradient(90deg,#e91e63,#ff6a00)",color:"#fff",borderRadius:10,padding:"0 16px",fontWeight:"bold",cursor:"pointer"}} onClick={()=>doSearch(search)}>🔍 Search</button></div>
  {search&&view==="home"&&<div style={{background:"#fff",borderRadius:14,boxShadow:"0 8px 24px rgba(0,0,0,.16)",marginTop:6,overflow:"hidden",textAlign:"left"}}>
   {suggestions.length===0&&<p style={{padding:12}}>Suggestion siglilla, Search press madi</p>}
   {suggestions.map(s=>{const p=products.find(x=>x.name.toLowerCase().includes(s.split(" ")[0])||s.includes(x.name.toLowerCase().split(" ")[0]));
    return <div key={s} onClick={()=>doSearch(s)} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",borderBottom:"1px solid #eee",cursor:"pointer"}}>
     <img src={p?(p.img||CAT_IMG[p.category]):CAT_IMG.All} style={{width:42,height:42,objectFit:"cover",borderRadius:6}}/>
     <div style={{flex:1}}><b>{s}</b><br/><small style={{color:"#2874f0"}}>in {p?CAT_LABEL[p.category]:"All"}</small></div><span>↗</span></div>})}
  </div>}</div>;
 return <div style={{fontFamily:"Arial,sans-serif",background:"#f7f9ff",minHeight:"100vh",color:"#14213d",overflowX:"hidden",maxWidth:"100vw"}}>
  <div style={{position:"sticky",top:0,zIndex:10,background:"#fff",boxShadow:"0 2px 14px rgba(0,0,0,.08)",padding:"6px 12px",display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",boxSizing:"border-box"}}>
   <div onClick={()=>{setView("home");setSearch("");setCat("All")}} style={{cursor:"pointer"}}>
    <span style={{fontSize:24,fontWeight:900,fontStyle:"italic"}}>📍<span style={{color:"#123a7a"}}>ASK</span><span style={{color:"#ff6a00"}}>ME</span><span style={{color:"#e91e63"}}>4</span><span style={{color:"#123a7a"}}>U</span></span>
    <div style={{fontSize:10,color:"#e91e63",fontWeight:"bold",marginLeft:28}}>Keliddu Ella Sigatte</div></div>
   <div style={{display:"flex",flexWrap:"wrap"}}><button style={{...nav,color:"#ff6a00",borderBottom:"3px solid #ff6a00"}} onClick={()=>setView("home")}>Home</button>
    <button style={nav} onClick={()=>setView("shops")}>Shops</button>
    <button style={nav} onClick={()=>setView("categories")}>Categories</button>
    <button style={nav} onClick={()=>setView("track")}>Track</button><button style={nav} onClick={()=>setView("dboy")}>Delivery</button>
    <button style={nav} onClick={()=>setView("customer")}>Customer</button>
    <button style={nav} onClick={()=>setView("admin")}>Admin</button></div>
   <div style={{display:"flex",alignItems:"center",flexWrap:"wrap"}}><span style={{fontWeight:"bold",color:"#243b9b",fontSize:14}}>📍 Your City </span>
    <button style={{...nav,fontSize:20}} onClick={()=>setView("cart")}>🛒<sup style={{background:"#ff6a00",color:"#fff",borderRadius:"50%",padding:"1px 6px",fontSize:12}}>{cartItems.reduce((s,i)=>s+i.qty,0)}</sup></button>
    <button style={{...btn,border:"2px solid #243b9b",color:"#243b9b",borderRadius:24,padding:"7px 14px"}} onClick={()=>setView("customer")}>{customer?customer.name:"Login"}</button>
    <button style={{...btn,background:"linear-gradient(90deg,#243b9b,#e91e63,#ff6a00)",color:"#fff",borderRadius:24,padding:"7px 14px"}} onClick={()=>setView("seller")}>Seller Sign Up</button></div>
  </div>
  <div style={{maxWidth:1280,margin:"auto",padding:12,paddingBottom:40,boxSizing:"border-box"}}>
  {view==="results"&&<div><button style={btn} onClick={()=>setView("home")}>← Home</button>
   <div style={{margin:"10px 0"}}>{searchBox}</div>
   <h2 style={{margin:6}}>{search||"Ella Product"} <small>({sorted.length} product, {searchSellers.length} seller)</small></h2>
   <div style={{display:"flex",background:"#fff",borderRadius:12,overflow:"hidden",boxShadow:"0 2px 10px rgba(0,0,0,.08)"}}>
    <select style={{flex:1,padding:14,border:"none",fontWeight:"bold",fontSize:15}} value={sort} onChange={e=>setSort(e.target.value)}>
     <option value="popular">⇅ Sort: Popular</option><option value="low">⇅ Price: Low to High</option><option value="high">⇅ Price: High to Low</option></select>
    <select style={{flex:1,padding:14,border:"none",borderLeft:"1px solid #eee",fontWeight:"bold",fontSize:15}} value={cat} onChange={e=>setCat(e.target.value)}>
     {CATS.map(c=><option key={c} value={c}>Filter: {CAT_LABEL[c]}</option>)}</select></div>
   {sorted.length===0&&<p>Product siglilla 😅 Bere hesaru try madi</p>}
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(165px,1fr))",gap:12,marginTop:14}}>
    {sorted.map(p=>productCard(p))}</div></div>}
  {view==="product"&&productPage&&<div style={{maxWidth:900,margin:"auto",paddingBottom:80}}>
   <button style={btn} onClick={()=>setView("results")}>← Back</button>
   <div style={{background:"#fff",borderRadius:18,overflow:"hidden",boxShadow:"0 4px 18px rgba(0,0,0,.08)"}}>
    <img src={productPage.img||CAT_IMG[productPage.category]} style={{width:"100%",maxHeight:520,objectFit:"cover"}}/>
    <div style={{padding:18}}>
     <span style={{background:"green",color:"#fff",borderRadius:6,padding:"3px 8px",fontWeight:"bold"}}>4.{productPage.id%9} ★</span> <small>{productPage.id*37} ratings</small>
     <h2>{productPage.shop} {productPage.name} {productPage.qtyText}</h2>
     {(productPage.category==="Cloth"||productPage.category==="Footwear")&&<div>
      <p><b>Selected Color: {selColor}</b></p>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{["Green","Blue","Pink","Black","White"].map(c=>
       <button key={c} style={{...btn,border:selColor===c?"3px solid #243b9b":"1px solid #ddd",background:c.toLowerCase(),color:c==="White"||c==="Pink"?"#000":"#fff",minWidth:64}} onClick={()=>setSelColor(c)}>{c}</button>)}</div>
      <p><b>Select Size</b></p>
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{(productPage.category==="Footwear"?["6","7","8","9","10"]:["S","M","L","XL","XXL"]).map(s=>
       <button key={s} style={{...btn,minWidth:52,border:selSize===s?"3px solid #243b9b":"1px solid #ddd"}} onClick={()=>setSelSize(s)}>{s}</button>)}</div></div>}
     <p><span style={{color:"green",fontWeight:"bold",fontSize:20}}>↓{Math.round((1-productPage.price/Math.round(productPage.price*1.8))*100)}%</span>
      <s> ₹{Math.round(productPage.price*1.8)}</s> <b style={{fontSize:28}}>₹{productPage.price}</b></p>
     {productPage.offer==="bogo"&&<p style={{color:"green",fontWeight:"bold"}}>🎁 Buy 1 Get 1 Free</p>}
     {(productPage.offer==="10"||productPage.offer==="20")&&<p style={{color:"green",fontWeight:"bold"}}>🎁 {productPage.offer}% Off applied</p>}
     <h3>Delivery details</h3>
     <p>📍 {cf.address||"Nimma address cart alli hakki"}<br/>🚚 Delivery by Tomorrow<br/>💵 Cash on Delivery available</p>
     <p style={{cursor:"pointer",color:"#243b9b"}} onClick={()=>openProductShop(productPage)}>
      <b>Sold By {productPage.shop}</b> 4.4★ • Show all sellers ›</p>
     <p>↩️ Easy Return &nbsp; 💵 Cash on Delivery &nbsp; ✔ Trusted Shop</p>
    </div></div>
   <h3>Similar Products</h3>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(165px,1fr))",gap:12}}>
    {products.filter(p=>p.category===productPage.category&&p.id!==productPage.id).map(p=>productCard(p))}</div>
   <div style={{position:"fixed",left:0,right:0,bottom:0,display:"flex",zIndex:30,boxShadow:"0 -2px 12px rgba(0,0,0,.15)"}}>
    <button style={{flex:1,padding:17,border:"none",background:"#fff",fontWeight:"bold",fontSize:16,cursor:"pointer"}}
     onClick={()=>{setCart({...cart,[productPage.id]:(cart[productPage.id]||0)+1});alert("🛒 Cart ge add aaytu")}}>Add to cart</button>
    <button style={{flex:1,padding:17,border:"none",background:"#ffc200",fontWeight:"bold",fontSize:16,cursor:"pointer"}}
     onClick={()=>{setCart({[productPage.id]:1});setView("cart")}}>Buy now</button></div></div>}
  {view==="shop"&&shopPage&&<div><button style={btn} onClick={()=>setView("shops")}>← Ella Shops</button>
   <div style={{...card,padding:0,margin:"10px 0"}}>
    <img src={CAT_IMG[shopPage.category]||CAT_IMG.All} style={{width:"100%",height:240,objectFit:"cover"}}/>
    <div style={{padding:18}}><h2 style={{margin:4}}>🏪 {shopPage.shop}</h2>
     <p>{CAT_LABEL[shopPage.category]} • {CAT_SUB[shopPage.category]} • <span style={{color:"green",fontWeight:"bold"}}>● Open Now</span></p>
     {shopPage.phone&&<p>📞 {shopPage.phone}</p>}
     <p><b>{products.filter(p=>p.sellerId===shopPage.id).length} Product</b> ee shop alli ide</p></div></div>
   <h3>{shopPage.shop} Products</h3>
   {products.filter(p=>p.sellerId===shopPage.id).length===0&&<p>Product innu add aagilla 😅</p>}
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(165px,1fr))",gap:12}}>
    {products.filter(p=>p.sellerId===shopPage.id).map(p=>productCard(p))}</div></div>}
  {view==="shops"&&<div><button style={btn} onClick={()=>setView("home")}>← Home</button><h2>Ella Shops ({sellers.length})</h2>
   <div style={{display:"flex",flexWrap:"wrap"}}>{CATS.map(c=><button key={c} style={{...btn,background:cat===c?"#ff6a00":"#fff",color:cat===c?"#fff":"#000"}} onClick={()=>setCat(c)}>{CAT_LABEL[c]}</button>)}</div>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:16,marginTop:12}}>
    {sellers.filter(s=>cat==="All"||s.category===cat).map((s,i)=>shopCard(s,i))}</div></div>}
  {view==="categories"&&<div><button style={btn} onClick={()=>setView("home")}>← Home</button><h2>Ella Categories</h2>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16}}>
    {CATS.slice(1).map(c=><div key={c} onClick={()=>{setCat(c);doSearch(CAT_LABEL[c])}} style={{...card,textAlign:"center",cursor:"pointer",margin:0}}>
     <img src={CAT_IMG[c]} style={{width:140,height:140,objectFit:"cover",borderRadius:"50%"}}/>
     <h3>{CAT_LABEL[c]}</h3><p>{CAT_SUB[c]}</p><b>{products.filter(p=>p.category===c).length} Product</b></div>)}
   </div></div>}
  {view==="home"&&<div>
   <div style={{display:"flex",flexWrap:"wrap",gap:20,alignItems:"center",background:"linear-gradient(115deg,#eaf3ff,#fff 45%,#ffe3c7)",padding:"24px 18px",boxSizing:"border-box"}}>
    <div style={{flex:"1 1 300px",minWidth:0}}>
     <div style={{fontSize:"clamp(44px,11vw,84px)",fontWeight:900,fontStyle:"italic",lineHeight:1}}><span style={{color:"#123a7a"}}>ASK</span><span style={{color:"#ff6a00"}}>ME</span><span style={{color:"#e91e63"}}>4U</span></div>
     <div style={{fontSize:"clamp(24px,6vw,40px)",fontWeight:800,color:"#123a7a"}}>Keliddu Ella Sigatte <span style={{color:"#ff6a00"}}>•</span></div>
     <div style={{fontSize:"clamp(22px,6vw,36px)",fontWeight:800,marginTop:12}}>Swalpa Kelasa, <span style={{color:"#ff6a00"}}>Ellarigu Anukula</span></div>
     <p style={{color:"#444",fontSize:16}}>Nimma oorina angadigalu, hotels matthu services - okkade search nalli.</p>
     {searchBox}
     <p>Popular: {["men shirts","Biryani","Footwear","Electronics","Mobile"].map(x=><button key={x} style={{...btn,borderRadius:20,padding:"5px 11px"}} onClick={()=>doSearch(x)}>{x}</button>)}</p>
     <div style={{display:"flex",flexWrap:"wrap"}}>
      <button style={{...btn,background:"#243b9b",color:"#fff",padding:"14px 20px",fontSize:16,flex:"1 1 150px"}} onClick={()=>setView("shops")}>🛍️ Order Madi →</button>
      <button style={{...btn,padding:"14px 20px",fontSize:16,color:"#ff6a00",border:"2px solid #ff6a00",flex:"1 1 150px"}} onClick={()=>setView("seller")}>🏪 Seller Add Agi →</button></div>
     <p style={{fontWeight:"bold",color:"#123a7a"}}>✔ Fast Delivery<br/><span style={{color:"#ff6a00"}}>✔ Trusted Shops</span> ✔ Easy Payments</p>
    </div>
    <div style={{flex:"1 1 300px",position:"relative",minWidth:0}}>
     <img src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=900&auto=format&fit=crop" style={{width:"100%",height:330,objectFit:"cover",borderRadius:"50% 46% 52% 48%",border:"10px solid #ff6a00",borderLeftColor:"#243b9b",boxSizing:"border-box"}}/>
     <div style={{position:"absolute",top:2,right:4,background:"#fff",borderRadius:14,padding:10,fontWeight:"bold",textAlign:"center",boxShadow:"0 6px 20px rgba(0,0,0,.16")}}>}<span style={{fontSize:30}}>🏍️</span>br/>Fast Delivery<br/><small>2 mins per KM perKM perKM</small></div>
     <div style={{position:"absolute",bottom:2,right:4,background:"#fff",borderRadius:14,padding:10,fontWeight:"bold",textAlign:"center",boxShadow:"0 6px 20px rgba(0,0,0,.16)"}}>🏪<br/>{sellers.length}+ Shops<br/><small>Nimma Hatti</small></div>
    </div></div>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:24}}><h2>Categories</h2>
    <button style={{...btn,color:"#243b9b",border:"none",fontSize:16}} onClick={()=>setView("categories")}>View All ›</button></div>
   <div style={{display:"flex",gap:16,overflowX:"auto",padding:"8px 4px 16px"}}>
    {CATS.slice(1).map(c=><div key={c} onClick={()=>{setCat(c);doSearch(CAT_LABEL[c])}} style={{textAlign:"center",cursor:"pointer",minWidth:122}}>
     <img src={CAT_IMG[c]} style={{width:120,height:120,objectFit:"cover",borderRadius:"50%",border:cat===c?"5px solid #ff6a00":"5px solid #ffe9d6"}}/>
     <div style={{fontWeight:900,fontSize:17,marginTop:6}}>{CAT_LABEL[c]}</div><small style={{color:"#666"}}>{CAT_SUB[c]}</small></div>)}
   </div>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"end"}}><div><h2 style={{marginBottom:2}}>Featured Shops</h2><small>Ee dinada special offers</small></div>
    <button style={{...btn,color:"#243b9b",border:"none",fontSize:15}} onClick={()=>{setCat("All");setView("shops")}}>View All Shops ›</button></div>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:16,marginTop:12}}>
    {sellers.slice(0,6).map((s,i)=>shopCard(s,i))}
   </div>
   <div style={{background:"linear-gradient(90deg,#243b9b,#e91e63,#ff6a00)",color:"#fff",borderRadius:22,padding:26,marginTop:28,textAlign:"center"}}>
    <h2 style={{margin:4}}>🎁 ₹499 Mele FREE Delivery!</h2><p>Buy 1 Get 1, 10% Off, 20% Off offers ella shop alli ide</p>
    <button style={{...btn,padding:"12px 26px",fontSize:16}} onClick={()=>setView("shops")}>Eega Order Madi →</button></div>
   <h2 style={{marginTop:28}}>Products</h2>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(165px,1fr))",gap:12}}>
    {products.map(p=>productCard(p))}
   </div></div>}
  {view==="customer"&&<div style={{maxWidth:640,margin:"auto"}}>
   {!customer?<div><h3>👤 Customer Sign Up / Login</h3>
    <input style={inp} placeholder="Hesaru (Sign Up)" onChange={e=>setCustF({...custF,name:e.target.value})}/>
    <input style={inp} placeholder="Phone number" onChange={e=>setCustF({...custF,phone:e.target.value})}/>
    <input style={inp} placeholder="Address (Sign Up)" onChange={e=>setCustF({...custF,address:e.target.value})}/>
    <input style={inp} type="password" placeholder="Password" onChange={e=>setCustF({...custF,pass:e.target.value})}/>
    <button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={custSignup}>Sign Up</button>
    <button style={btn} onClick={custLogin}>Login</button>
    {resetBox(custReset)}</div>
   :<div><h3>👤 {customer.name}</h3><p>📞 {customer.phone}<br/>🏠 {customer.address}</p>
    <button style={btn} onClick={()=>setCustomer(null)}>Logout</button>
    <button style={{...btn,background:"#243b9b",color:"#fff"}} onClick={()=>setView("shops")}>🛍️ Order Madi</button>
    <h4>Nimma Orders</h4>{orders.filter(o=>o.phone===customer.phone).map(o=>orderCard(o,"customer"))}
    {resetBox(custReset)}</div>}</div>}
  {view==="cart"&&<div style={{maxWidth:640,margin:"auto"}}><h3>Cart Bill</h3>
   {cartItems.map(i=><div key={i.id} style={card}><b>{i.name} {i.qtyText}</b> 🏪{i.shop} x{i.qty} = ₹{i.gross}
    {i.disc>0&&<div style={{color:"green"}}>🎁 Discount -₹{i.disc}</div>}
    <button style={btn} onClick={()=>setCart({...cart,[i.id]:Math.max(0,i.qty-1)})}>-</button>
    <button style={btn} onClick={()=>setCart({...cart,[i.id]:i.qty+1})}>+</button></div>)}
   <p>Product: ₹{gross}<br/>Discount: -₹{discount}<br/>Delivery: ₹{delivery}<br/><b>Total: ₹{total}</b></p>
   <input style={inp} placeholder="Nimma hesaru" value={cf.name} onChange={e=>setCf({...cf,name:e.target.value})}/>
   <input style={inp} placeholder="10 digit phone" value={cf.phone} onChange={e=>setCf({...cf,phone:e.target.value})}/>
   <input style={inp} placeholder="Full address" value={cf.address} onChange={e=>setCf({...cf,address:e.target.value})}/>
   <button style={btn} onClick={()=>gps(async(lat,lng)=>{let a="";try{let r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);let j=await r.json();a=j.display_name||""}catch(e){}setCf({...cf,lat,lng,address:a||cf.address});alert(a?"GPS Address Set ✅":"GPS Location Set ✅")})}>📍 Use My Current Location (GPS)</button>
   <button style={{...btn,background:payMethod==="upi"?"#673ab7":"#fff",color:payMethod==="upi"?"#fff":"#000"}} onClick={()=>setPayMethod("upi")}>📱 UPI (PAID)</button>
   <button style={{...btn,background:payMethod==="cod"?"red":"#fff",color:payMethod==="cod"?"#fff":"#000"}} onClick={()=>setPayMethod("cod")}>💵 Cash on Delivery</button><br/>
   {payMethod==="upi"&&<a href={`upi://pay?pa=${UPI}&pn=ASKME4U&am=${total}&cu=INR`}><button style={{...btn,background:"#673ab7",color:"#fff"}}>UPI Pay ₹{total}</button></a>}
   <button style={{...btn,background:"green",color:"#fff",width:"95%"}} onClick={placeOrder}>Order Confirm</button></div>}
  {view==="success"&&lastOrder&&<div style={{textAlign:"center",maxWidth:560,margin:"auto"}}><h3>🎉 Order Confirmation</h3>
   <p>{lastOrder.id}<br/>₹{lastOrder.total}<br/>{lastOrder.status}</p>{payBadge(lastOrder)}<br/>
   <button style={{...btn,background:"#000",color:"#fff"}} onClick={()=>printBill(lastOrder)}>🧾 Invoice Print</button>
   <button style={btn} onClick={()=>setView("track")}>📍 Track</button></div>}
  {view==="seller"&&<div style={{maxWidth:760,margin:"auto"}}>
   {!seller?<div><h3>🏪 Seller Register / Sign Up / Login</h3>
    <input style={inp} placeholder="Shop hesaru (Sign Up)" onChange={e=>setSf({...sf,shop:e.target.value})}/>
    <select style={inp} value={sf.category} onChange={e=>setSf({...sf,category:e.target.value})}>{CATS.slice(1).map(c=><option key={c} value={c}>{CAT_LABEL[c]}</option>)}</select>
    <input style={inp} placeholder="WhatsApp number" onChange={e=>setSf({...sf,phone:e.target.value})}/>
    <input style={inp} type="password" placeholder="Password" onChange={e=>setSf({...sf,pass:e.target.value})}/>
    <button style={btn} onClick={()=>gps((lat,lng)=>{setSf({...sf,lat,lng});alert("GPS save aaytu")})}>📍 Shop GPS</button><br/>
    <button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={signup}>Sign Up</button><button style={btn} onClick={login}>Login</button>
    {resetBox(sellerReset)}</div>
   :<div><h3>{seller.shop} ({CAT_LABEL[seller.category]})</h3><button style={btn} onClick={()=>setSeller(null)}>Logout</button>
    <button style={btn} onClick={()=>openShop(seller)}>🏪 Nimma Shop Nodi</button>
    <button style={btn} onClick={()=>Notification.requestPermission()}>🔔 Notification Allow Madi</button>
{(()=>{const my=orders.filter(o=>o.sellerId===seller.id&&o.status==="Delivered");
 const sale=my.reduce((s,o)=>s+o.productTotal,0),paid=paidTo("seller",seller.id);
 const balance=Math.max(0,Math.round(sale*.9)-paid);
 return <div style={{...card,background:"#e8f5e9"}}>
 <h3>💰 Nimma Balance: ₹{balance}</h3>
 <p>Delivered Orders: {my.length}<br/>Total Sale: ₹{sale}<br/>Admin Paid: ₹{paid}</p></div>})()}

    <div style={{...card,margin:"14px 0"}}>
     <h3 style={{marginTop:0}}>➕ Product Add Madi (Easy)</h3>
     <p><b>1.</b> Product name type madi &nbsp; <b>2.</b> Photo select madi &nbsp; <b>3.</b> Price hakki Add madi</p>
     <input style={{...inp,fontSize:18}} placeholder="✍️ Product name type madi ex: Men Shirts / Biryani / Rice"
      value={pf.name} onChange={e=>setPf({...pf,name:e.target.value})}
      onKeyDown={e=>e.key==="Enter"&&searchImages()}/>
     {pf.name.length>1&&<div style={{maxWidth:560,margin:"auto",background:"#fff",border:"1px solid #eee",borderRadius:12,overflow:"hidden"}}>
      {[...PRESET,...catalog,...products].filter(c=>c.name.toLowerCase().includes(pf.name.toLowerCase().split(" ")[0])).slice(0,6).map((c,i)=>
       <div key={i} onClick={()=>{setPf({...pf,name:c.name,qtyText:c.qtyText||"",category:c.category||seller.category,img:c.img||"",emoji:c.emoji||"🛒"});searchImages(c.name)}}
        style={{padding:"10px 14px",borderBottom:"1px solid #eee",cursor:"pointer"}}>
        {c.emoji||"🛒"} <b>{c.name}</b> {c.qtyText} <small style={{color:"#2874f0"}}>in {CAT_LABEL[c.category]||c.category}</small></div>)}
     </div>}
     <button style={{...btn,background:"#2874f0",color:"#fff",width:"95%",padding:15,fontSize:17}} onClick={()=>searchImages()}>🔍 Website Photo Search Madi</button>
     <p>{imgMsg}</p>
     {imgResults.length>0&&<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(105px,1fr))",gap:10}}>
      {imgResults.map((src,i)=><img key={i} src={src} onClick={()=>{setPf({...pf,img:src});setImgMsg("✅ Photo select aaytu! Eega price hakki")}}
       style={{width:"100%",height:110,objectFit:"cover",borderRadius:12,cursor:"pointer",border:pf.img===src?"5px solid green":"2px solid #eee",boxSizing:"border-box"}}/>)}
     </div>}
     {pf.img&&<div style={{textAlign:"center",marginTop:12}}><b>Select aada photo:</b><br/>
      <img src={pf.img} style={{width:180,height:180,objectFit:"cover",borderRadius:16,border:"4px solid green"}}/></div>}
     <input style={inp} placeholder="Quantity / Size ex: 1kg / L Size / 1 Plate" value={pf.qtyText} onChange={e=>setPf({...pf,qtyText:e.target.value})}/>
     <select style={inp} value={pf.category} onChange={e=>setPf({...pf,category:e.target.value})}>{CATS.slice(1).map(c=><option key={c} value={c}>{CAT_LABEL[c]}</option>)}</select>
     <select style={inp} value={pf.offer} onChange={e=>setPf({...pf,offer:e.target.value})}><option value="none">No Offer</option><option value="bogo">Buy 1 Get 1</option><option value="10">10% Off</option><option value="20">20% Off</option></select>
     <input style={{...inp,fontSize:22}} type="number" placeholder="💰 Price hakki" value={pf.price} onChange={e=>setPf({...pf,price:e.target.value})}/>
     <button style={{...btn,background:"green",color:"#fff",width:"95%",padding:16,fontSize:18}} onClick={addProduct}>✅ Product Add Madi</button>
    </div>

    <div style={{...card,margin:"14px 0"}}>
     <h4 style={{marginTop:0}}>📷 Barcode Idre Scan Madi</h4>
     <video ref={videoRef} style={{width:"100%",borderRadius:12}} playsInline muted></video>
     <button style={{...btn,background:"#000",color:"#fff",width:"95%",padding:14}} onClick={scan}>📷 Barcode Scan Madi</button><p>{scanMsg}</p>
     <input style={inp} placeholder="Barcode number type madbodu" value={pf.barcode} onChange={e=>setPf({...pf,barcode:e.target.value})}/>
     <button style={btn} onClick={()=>lookupBarcode(pf.barcode)}>Barcode Search</button>
    </div>

    <div style={{...card,margin:"14px 0"}}>
     <h4 style={{marginTop:0}}>🧾 Bill Photo Indha Add</h4>
     <input style={inp} type="file" accept="image/*" capture="environment" onChange={e=>billScan(e.target.files[0])}/><p>{billMsg}</p>
     {billItems.map((b,i)=><div key={i} style={{display:"flex",gap:6,margin:6}}>
      <input style={{flex:2,padding:10,minWidth:0}} value={b.name} onChange={e=>setBillItems(billItems.map((x,j)=>j===i?{...x,name:e.target.value}:x))}/>
      <input style={{flex:1,padding:10,minWidth:0}} type="number" value={b.price} onChange={e=>setBillItems(billItems.map((x,j)=>j===i?{...x,price:Number(e.target.value)}:x))}/>
      <button style={btn} onClick={()=>setBillItems(billItems.filter((_,j)=>j!==i))}>❌</button></div>)}
     {billItems.length>0&&<button style={{...btn,background:"green",color:"#fff",width:"95%"}} onClick={addBillItems}>✅ Bill Ella Add ({billItems.length})</button>}
    </div>
    {resetBox(sellerReset)}
    <h4>Nimma Orders</h4>{orders.filter(o=>o.sellerId===seller.id).map(o=>orderCard(o,"seller"))}
   </div>}</div>}
  {view==="dboy"&&<div style={{maxWidth:640,margin:"auto"}}>
   {!dboy?<div><h3>🚴 Delivery Boy Register / Sign Up / Login</h3>
    <input style={inp} placeholder="Hesaru (Sign Up)" onChange={e=>setDf({...df,name:e.target.value})}/>
    <input style={inp} placeholder="Phone number" onChange={e=>setDf({...df,phone:e.target.value})}/>
    <input style={inp} type="password" placeholder="Password" onChange={e=>setDf({...df,pass:e.target.value})}/>
    <button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={dSignup}>Sign Up</button><button style={btn} onClick={dLogin}>Login</button>
    {resetBox(dReset)}</div>
   :<div><h3>🚴 {dboy.name}</h3><p>📞 {dboy.phone}</p><button style={btn} onClick={()=>setDboy(null)}>Logout</button>
    <button style={btn} onClick={()=>Notification.requestPermission()}>🔔 Notification Allow Madi</button>
{(()=>{const my=orders.filter(o=>o.deliveryBoyId===dboy.id&&o.status==="Delivered");
 const earn=my.reduce((s,o)=>s+(o.delivery||20),0),paid=paidTo("dboy",dboy.id);
 return <div style={{...card,background:"#e8f5e9"}}>
 <h3>💰 Nimma Balance: ₹{Math.max(0,earn-paid)}</h3>
 <p>Delivered: {my.length}<br/>Total Earning: ₹{earn}<br/>Admin Paid: ₹{paid}</p></div>})()}
    <h4>Nimge Assign Aada Orders</h4>
    {orders.filter(o=>o.deliveryBoyId===dboy.id).length===0&&<p>Order innu assign aagilla</p>}
    {orders.filter(o=>o.deliveryBoyId===dboy.id).map(o=><div key={o.id}>{orderCard(o,"dboy")}
     {o.status!=="Out for Delivery"&&o.status!=="Delivered"&&<button style={{...btn,background:"#ff7a00",color:"#fff",width:"95%"}} onClick={()=>startTracking(o,dboy.name)}>🚴 Delivery Start GPS</button>}</div>)}
    {resetBox(dReset)}</div>}</div>}
  {view==="track"&&<div style={{maxWidth:640,margin:"auto"}}><h3>📍 Tracking</h3>
   <input style={inp} placeholder="Phone number" value={trackPhone} onChange={e=>setTrackPhone(e.target.value)}/>
   {orders.filter(o=>o.phone===trackPhone).map(o=>orderCard(o,"customer"))}</div>}
  {view==="admin"&&<div style={{maxWidth:640,margin:"auto"}}>
   {!admin?<div style={{textAlign:"center"}}><h3>🔐 Admin Login</h3>
    <input style={inp} type="password" placeholder="Admin password hakki" value={adminPass} onChange={e=>setAdminPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&adminLogin()}/>
    <button style={{...btn,background:"#123a7a",color:"#fff",width:"95%",padding:14}} onClick={adminLogin}>🔐 Login</button></div>
   :<div><h3>Admin</h3><button style={btn} onClick={()=>{setAdmin(false);setAdminPass("")}}>Logout</button>
    <p>Sellers: {sellers.length}<br/>Customers: {customers.length}<br/>Delivery Boys: {dboys.length}<br/>Products: {products.length}<br/>Orders: {orders.length}<br/>Commission: ₹{Math.round(orders.reduce((s,o)=>s+o.productTotal,0)*.1)}</p>
   <div style={card}><h3>💰 Settlement Pay Madi</h3>
{sellers.map(s=>{const sale=orders.filter(o=>o.sellerId===s.id&&o.status==="Delivered").reduce((a,o)=>a+o.productTotal,0);
 const bal=Math.max(0,Math.round(sale*.9)-paidTo("seller",s.id));
 return <p key={s.id}>{s.shop||s.name}: <b>₹{bal}</b> {bal>0&&<button style={btn} onClick={()=>paySettlement("seller",s.id,s.shop||s.name,bal)}>Pay</button>}</p>})}
{dboys.map(d=>{const earn=orders.filter(o=>o.deliveryBoyId===d.id&&o.status==="Delivered").reduce((a,o)=>a+(o.delivery||20),0);
 const bal=Math.max(0,earn-paidTo("dboy",d.id));
 return <p key={d.id}>🛵 {d.name}: <b>₹{bal}</b> {bal>0&&<button style={btn} onClick={()=>paySettlement("dboy",d.id,d.name,bal)}>Pay</button>}</p>})}
<h4>Payment History</h4>
{settlements.map(s=><p key={s.id}>₹{s.amount} • {s.type} • {s.date}</p>)}
</div>
    <h4>Ella Sellers</h4>{sellers.map(s=><div key={s.id} style={card}>🏪 <b>{s.shop}</b> • {CAT_LABEL[s.category]}<br/>📞 {s.phone} {s.blocked?'🚫 Blocked':''}<br/><button onClick={()=>{const shop=prompt('Shop name',s.shop);if(!shop)return;const phone=prompt('Phone',s.phone);if(!phone)return;setSellers(p=>p.map(x=>x.id===s.id?{...x,shop,phone}:x));setProducts(p=>p.map(x=>x.sellerId===s.id?{...x,shop}:x));alert('Seller updated ✅')}}>✏️ Edit</button> <button onClick={()=>setSellers(p=>p.map(x=>x.id===s.id?{...x,blocked:!x.blocked}:x))}>{s.blocked?'✅ Unblock':'🚫 Block'}</button> <button onClick={()=>{if(confirm('Seller delete madbekaa?')){setSellers(p=>p.filter(x=>x.id!==s.id));setProducts(p=>p.filter(x=>x.sellerId!==s.id))}}}>🗑️ Delete</button></div>)}
    <h4>Ella Delivery Boys</h4>{dboys.map(d=><div key={d.id} style={card}>🚴 <b>{d.name}</b> 📞 {d.phone} {d.blocked?'🚫 Blocked':''}<br/><button onClick={()=>{const name=prompt('Name',d.name);if(!name)return;const phone=prompt('Phone',d.phone);if(!phone)return;setDboys(p=>p.map(x=>x.id===d.id?{...x,name,phone}:x));alert('Delivery boy updated ✅')}}>✏️ Edit</button> <button onClick={()=>setDboys(p=>p.map(x=>x.id===d.id?{...x,blocked:!x.blocked}:x))}>{d.blocked?'✅ Unblock':'🚫 Block'}</button> <button onClick={()=>{if(confirm('Delivery boy delete madbekaa?'))setDboys(p=>p.filter(x=>x.id!==d.id))}}>🗑️ Delete</button></div>)}
    <h4>Ella Orders</h4>
    {orders.map(o=><div key={o.id}>{orderCard(o,"admin")}
     <select style={inp} value={o.status} onChange={e=>updOrder(o.id,{status:e.target.value})}>
      <option>Order Placed</option><option>Accepted</option><option>Packing</option><option>Assigned to Delivery Boy</option><option>Out for Delivery</option><option>Delivered</option><option>Cancelled</option></select></div>)}
   </div>}</div>}
  </div>
  <div style={{background:"#123a7a",color:"#fff",padding:"30px 16px 80px",textAlign:"center"}}>
   <div style={{fontSize:32,fontWeight:900,fontStyle:"italic"}}>ASK<span style={{color:"#ff6a00"}}>ME</span><span style={{color:"#ff4d94"}}>4U</span></div>
   <p>Keliddu Ella Sigatte • Swalpa Kelasa, Ellarigu Anukula</p>
   <p><button style={{...nav,color:"#fff"}} onClick={()=>setView("home")}>Home</button>
    <button style={{...nav,color:"#fff"}} onClick={()=>setView("shops")}>Shops</button>
    <button style={{...nav,color:"#fff"}} onClick={()=>setView("categories")}>Categories</button>
    <button style={{...nav,color:"#fff"}} onClick={()=>setView("seller")}>Seller</button>
    <button style={{...nav,color:"#fff"}} onClick={()=>setView("dboy")}>Delivery</button>
    <button style={{...nav,color:"#fff"}} onClick={()=>setView("customer")}>Customer</button></p>
   <p>📞 9008193764 • 💬 WhatsApp Order</p><small>© ASKME4U</small></div>
  {view!=="product"&&<a href="https://wa.me/919008193764" target="_blank" style={{position:"fixed",right:12,bottom:12,background:"#25D366",color:"#fff",padding:"10px 14px",borderRadius:30,fontWeight:"bold",textDecoration:"none",zIndex:20,fontSize:14}}>💬 WhatsApp</a>}
 </div>
}
