import { useState, useEffect, useRef } from "react";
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
const PRESET=[
 {name:"Akki Rice",qtyText:"1kg",category:"Kirana",emoji:"🍚"},{name:"Atta",qtyText:"1kg",category:"Kirana",emoji:"🌾"},
 {name:"Sakkare Sugar",qtyText:"1kg",category:"Kirana",emoji:"🧂"},{name:"Sunflower Enne Oil",qtyText:"1L",category:"Kirana",emoji:"🛢️"},
 {name:"Biscuit",qtyText:"1 Packet",category:"Kirana",emoji:"🍪"},{name:"Soap",qtyText:"100g",category:"Kirana",emoji:"🧼"},
 {name:"Onion Eerulli",qtyText:"1kg",category:"Grocery",emoji:"🧅"},{name:"Tomato",qtyText:"1kg",category:"Grocery",emoji:"🍅"},
 {name:"Milk Haalu",qtyText:"500ml",category:"Grocery",emoji:"🥛"},{name:"Egg Motte",qtyText:"12",category:"Grocery",emoji:"🥚"},
 {name:"T-Shirt",qtyText:"L Size",category:"Cloth",emoji:"👕"},{name:"Saree",qtyText:"Free Size",category:"Cloth",emoji:"🥻"},
 {name:"Jeans Pant",qtyText:"32 Size",category:"Cloth",emoji:"👖"},{name:"Sports Shoes",qtyText:"8 Size",category:"Footwear",emoji:"👟"},
 {name:"Chappal",qtyText:"8 Size",category:"Footwear",emoji:"🩴"},{name:"LED TV",qtyText:"32 inch",category:"Electronics",emoji:"📺"},
 {name:"Ceiling Fan",qtyText:"1200mm",category:"Electronics",emoji:"🌀"},{name:"Mixer",qtyText:"750W",category:"Electronics",emoji:"🔌"},
 {name:"Chicken Biryani",qtyText:"1 Plate",category:"Hotel",emoji:"🍗"},{name:"Masala Dosa",qtyText:"1",category:"Hotel",emoji:"🥞"},
 {name:"Paracetamol",qtyText:"10 Tablet",category:"Medical",emoji:"💊"},{name:"Lipstick",qtyText:"1",category:"Beauty",emoji:"💄"},
 {name:"Face Cream",qtyText:"50g",category:"Beauty",emoji:"🧴"},{name:"Toy Car",qtyText:"1",category:"Toys",emoji:"🚗"},
 {name:"Teddy Bear",qtyText:"1",category:"Toys",emoji:"🧸"},{name:"Cooker",qtyText:"3L",category:"Home",emoji:"🍲"},
 {name:"Notebook",qtyText:"200 Page",category:"Books",emoji:"📓"},{name:"Pen",qtyText:"1",category:"Books",emoji:"🖊️"}];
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
 {id:2,sellerId:2,shop:"Trendy Fashion Point",name:"T-Shirt",qtyText:"L Size",price:499,category:"Cloth",offer:"bogo",img:"",barcode:"",emoji:"👕"},
 {id:3,sellerId:3,shop:"Hotel Biryani House",name:"Chicken Biryani",qtyText:"1 Plate",price:199,category:"Hotel",offer:"10",img:"",barcode:"",emoji:"🍗"},
 {id:4,sellerId:3,shop:"Hotel Biryani House",name:"Masala Dosa",qtyText:"1",price:79,category:"Hotel",offer:"none",img:"",barcode:"",emoji:"🥞"},
 {id:5,sellerId:4,shop:"Daily Grocery Mart",name:"Onion Eerulli",qtyText:"1kg",price:45,category:"Grocery",offer:"none",img:"",barcode:"",emoji:"🧅"},
 {id:6,sellerId:4,shop:"Daily Grocery Mart",name:"Tomato",qtyText:"1kg",price:40,category:"Grocery",offer:"20",img:"",barcode:"",emoji:"🍅"},
 {id:7,sellerId:1,shop:"Fresh Kirana Store",name:"Sunflower Enne Oil",qtyText:"1L",price:145,category:"Kirana",offer:"10",img:"",barcode:"",emoji:"🛢️"},
 {id:8,sellerId:2,shop:"Trendy Fashion Point",name:"Saree",qtyText:"Free Size",price:899,category:"Cloth",offer:"20",img:"",barcode:"",emoji:"🥻"},
 {id:9,sellerId:5,shop:"City Medical Store",name:"Paracetamol",qtyText:"10 Tablet",price:30,category:"Medical",offer:"none",img:"",barcode:"",emoji:"💊"},
 {id:10,sellerId:6,shop:"Mobile World",name:"Mobile Phone",qtyText:"128GB",price:9999,category:"Other",offer:"10",img:"",barcode:"",emoji:"📱"},
 {id:11,sellerId:7,shop:"Style Footwear",name:"Sports Shoes",qtyText:"8 Size",price:999,category:"Footwear",offer:"20",img:"",barcode:"",emoji:"👟"},
 {id:12,sellerId:8,shop:"Smart Electronics",name:"LED TV",qtyText:"32 inch",price:12999,category:"Electronics",offer:"10",img:"",barcode:"",emoji:"📺"},
 {id:13,sellerId:8,shop:"Smart Electronics",name:"Ceiling Fan",qtyText:"1200mm",price:1899,category:"Electronics",offer:"none",img:"",barcode:"",emoji:"🌀"},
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
 const [sellers,setSellers]=useState(()=>load("ask3_sellers",DEMO_SELLERS));
 const [dboys,setDboys]=useState(()=>load("ask3_dboys",[]));
 const [products,setProducts]=useState(()=>load("ask3_products",DEMO_PRODUCTS));
 const [orders,setOrders]=useState(()=>load("ask3_orders",[])),[catalog,setCatalog]=useState(()=>load("ask3_catalog",[]));
 const [cart,setCart]=useState({}),[seller,setSeller]=useState(null),[dboy,setDboy]=useState(null);
 const [admin,setAdmin]=useState(false),[adminPass,setAdminPass]=useState("");
 const [sf,setSf]=useState({shop:"",phone:"",pass:"",category:"Kirana",lat:0,lng:0}),[df,setDf]=useState({name:"",phone:"",pass:""});
 const [pf,setPf]=useState({name:"",qtyText:"",price:"",category:"Kirana",offer:"none",img:"",barcode:"",emoji:"🛒"});
 const [cf,setCf]=useState({name:"",phone:"",address:"",lat:0,lng:0}),[payMethod,setPayMethod]=useState("cod");
 const [trackPhone,setTrackPhone]=useState(""),[lastOrder,setLastOrder]=useState(null),[scanMsg,setScanMsg]=useState("");
 const [billItems,setBillItems]=useState([]),[billMsg,setBillMsg]=useState("");
 const videoRef=useRef(null),watchRef=useRef(null);
 useEffect(()=>save("ask3_sellers",sellers),[sellers]);useEffect(()=>save("ask3_dboys",dboys),[dboys]);
 useEffect(()=>save("ask3_products",products),[products]);useEffect(()=>save("ask3_orders",orders),[orders]);
 useEffect(()=>save("ask3_catalog",catalog),[catalog]);
 const gps=fn=>navigator.geolocation.getCurrentPosition(p=>fn(p.coords.latitude,p.coords.longitude),()=>alert("GPS Allow madi"));
 const cartItems=Object.entries(cart).map(([id,qty])=>{const p=products.find(x=>x.id==id);return p?{...p,qty,...lineCalc(p,qty)}:null}).filter(Boolean);
 const gross=cartItems.reduce((s,i)=>s+i.gross,0),discount=cartItems.reduce((s,i)=>s+i.disc,0),productTotal=gross-discount;
 const firstSeller=sellers.find(s=>s.id===cartItems[0]?.sellerId);
 const km=cf.lat&&firstSeller?.lat?dist(cf.lat,cf.lng,firstSeller.lat,firstSeller.lng):1;
 const delivery=cartItems.length?(productTotal>=499?0:km<=2?20:km<=5?40:60):0,total=productTotal+delivery;
 const shown=products.filter(p=>(cat==="All"||p.category===cat)&&(!search||(p.name+" "+p.shop+" "+p.category+" "+CAT_LABEL[p.category]+" "+(p.barcode||"")).toLowerCase().includes(search.toLowerCase())));
 const searchSellers=[...new Set(shown.map(p=>p.shop))];
 const updOrder=(id,patch)=>setOrders(prev=>prev.map(o=>o.id===id?{...o,...patch}:o));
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
 function dSignup(){if(!df.name||df.phone.length<10||!df.pass)return alert("Hesaru, phone, password hakki");
  if(dboys.find(s=>s.phone===df.phone))return alert("Already ide, Login madi");
  const d={...df,id:Date.now()};setDboys([...dboys,d]);setDboy(d);alert("Delivery Boy ready!")}
 function dLogin(){const d=dboys.find(x=>x.phone===df.phone&&x.pass===df.pass);if(!d)return alert("Phone / password tappu");setDboy(d)}
 function adminLogin(){if(adminPass===ADMIN_PASS){setAdmin(true);alert("✅ Admin Login aaytu")}else alert("❌ Password tappu")}
 async function lookupBarcode(code){if(!code)return;setScanMsg("Hudkuta ide...");
  const local=[...catalog,...products].find(c=>c.barcode===code);
  if(local){setPf({...pf,name:local.name,qtyText:local.qtyText||"",category:local.category||seller.category,img:local.img||"",emoji:local.emoji||"🛒",barcode:code,price:""});setScanMsg("✅ Siktu! Price hakki");return}
  try{const j=await(await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json`)).json();
   if(j.status===1){const p=j.product;setPf({...pf,barcode:code,name:(p.brands?p.brands+" ":"")+(p.product_name||""),qtyText:p.quantity||"",img:p.image_front_url||"",price:""});setScanMsg("✅ Siktu! Price hakki")}
   else{setPf({...pf,barcode:code});setScanMsg("Siglilla, manual hakki")}}catch{setPf({...pf,barcode:code});setScanMsg("Internet illa, manual hakki")}}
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
 function addBillItems(){const news=billItems.map((b,i)=>({id:Date.now()+i,sellerId:seller.id,shop:seller.shop,name:b.name,qtyText:"",price:b.price,category:seller.category,offer:"none",img:"",barcode:"",emoji:"🧾"}));
  setProducts([...news,...products]);setBillItems([]);alert(news.length+" product add aaytu!")}
 function addProduct(){if(!pf.name||!pf.price)return alert("Hesaru mattu price hakki");
  setProducts([{...pf,id:Date.now(),price:Number(pf.price),sellerId:seller.id,shop:seller.shop},...products]);
  if(pf.barcode&&!catalog.find(c=>c.barcode===pf.barcode))setCatalog([...catalog,{barcode:pf.barcode,name:pf.name,qtyText:pf.qtyText,category:pf.category,img:pf.img,emoji:pf.emoji}]);
  setPf({name:"",qtyText:"",price:"",category:seller.category,offer:"none",img:"",barcode:"",emoji:"🛒"});alert("Product add aaytu!")}
 function placeOrder(){if(!cartItems.length)return alert("Cart khali ide");
  if(!cf.name||cf.phone.length<10||!cf.address)return alert("Name, phone, address hakki");
  const paid=payMethod==="upi";
  const o={id:"ORD"+Date.now().toString().slice(-6),date:new Date().toLocaleString(),shop:cartItems[0].shop,sellerId:cartItems[0].sellerId,customer:cf.name,phone:cf.phone,address:cf.address,items:cartItems,gross,discount,productTotal,delivery,total,status:"Order Placed",paid,cashCollected:false,deliveryName:"",deliveryBoyId:null,dLat:0,dLng:0};
  setOrders([o,...orders]);setLastOrder(o);setCart({});setView("success")}
 const btn={padding:"10px 16px",margin:4,borderRadius:14,border:"1px solid #eee",background:"#fff",fontWeight:"bold",cursor:"pointer"};
 const nav={background:"none",border:"none",fontWeight:"bold",fontSize:16,cursor:"pointer",padding:"8px 10px",color:"#14213d"};
 const inp={display:"block",width:"92%",maxWidth:560,padding:13,margin:"8px auto",borderRadius:12,border:"1px solid #ddd",fontSize:16};
 const card={background:"#fff",border:"1px solid #f0e6da",borderRadius:18,padding:14,margin:6,boxShadow:"0 4px 18px rgba(0,0,0,.07)",overflow:"hidden"};
 const payBadge=o=>o.paid?<div style={{background:"green",color:"#fff",padding:10,borderRadius:10,textAlign:"center",fontWeight:"bold",fontSize:20}}>✅ PAID</div>
  :<div style={{background:"red",color:"#fff",padding:10,borderRadius:10,textAlign:"center",fontWeight:"bold",fontSize:20}}>💵 CASH ON DELIVERY<br/>Collect: ₹{o.total}</div>;
 const shopCard=(s,i)=><div key={s.id} style={{...card,padding:0,margin:0}}>
  <div style={{position:"relative"}}><img src={CAT_IMG[s.category]||CAT_IMG.All} style={{width:"100%",height:190,objectFit:"cover"}}/>
   {i===0&&<span style={{position:"absolute",top:12,left:0,background:"#ff6a00",color:"#fff",fontWeight:"bold",padding:"5px 12px"}}>BESTSELLER</span>}</div>
  <div style={{padding:16}}><div style={{display:"flex",justifyContent:"space-between"}}><h3 style={{margin:0}}>{s.shop}</h3><span style={{color:"#ff8f00",fontWeight:"bold"}}>★★★★★ 4.{5+i%4}</span></div>
   <p style={{color:"#555"}}>{CAT_LABEL[s.category]} • {CAT_SUB[s.category]} • Near You</p>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{color:"green",fontWeight:"bold"}}>● Open Now</span>
    <button style={{...btn,background:"linear-gradient(90deg,#243b9b,#e91e63,#ff6a00)",color:"#fff",borderRadius:22,padding:"10px 24px"}} onClick={()=>{setSearch(s.shop);setCat("All");setView("home");setTimeout(()=>window.scrollTo(0,1600),100)}}>Order →</button></div>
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
  <button style={btn} onClick={()=>printBill(o)}>🖨️ Bill Print</button></div>;
 return <div style={{fontFamily:"Arial,sans-serif",background:"#f7f9ff",minHeight:"100vh",color:"#14213d"}}>
  <div style={{position:"sticky",top:0,zIndex:10,background:"#fff",boxShadow:"0 2px 14px rgba(0,0,0,.08)",padding:"8px 18px",display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between"}}>
   <div onClick={()=>{setView("home");setSearch("");setCat("All")}} style={{cursor:"pointer"}}>
    <span style={{fontSize:27,fontWeight:900,fontStyle:"italic"}}>📍<span style={{color:"#123a7a"}}>ASK</span><span style={{color:"#ff6a00"}}>ME</span><span style={{color:"#e91e63"}}>4</span><span style={{color:"#123a7a"}}>U</span></span>
    <div style={{fontSize:10,color:"#e91e63",fontWeight:"bold",marginLeft:28}}>Keliddu Ella Sigatte</div></div>
   <div><button style={{...nav,color:"#ff6a00",borderBottom:"3px solid #ff6a00"}} onClick={()=>setView("home")}>Home</button>
    <button style={nav} onClick={()=>setView("shops")}>Shops</button>
    <button style={nav} onClick={()=>setView("categories")}>Categories</button>
    <button style={nav} onClick={()=>setView("track")}>Track</button><button style={nav} onClick={()=>setView("dboy")}>Delivery</button>
    <button style={nav} onClick={()=>setView("admin")}>Admin</button></div>
   <div><span style={{fontWeight:"bold",color:"#243b9b"}}>📍 Your City </span>
    <button style={{...nav,fontSize:22}} onClick={()=>setView("cart")}>🛒<sup style={{background:"#ff6a00",color:"#fff",borderRadius:"50%",padding:"1px 6px",fontSize:12}}>{cartItems.reduce((s,i)=>s+i.qty,0)}</sup></button>
    <button style={{...btn,border:"2px solid #243b9b",color:"#243b9b",borderRadius:24}} onClick={()=>setView("seller")}>Login</button>
    <button style={{...btn,background:"linear-gradient(90deg,#243b9b,#e91e63,#ff6a00)",color:"#fff",borderRadius:24}} onClick={()=>setView("seller")}>Sign Up</button></div>
  </div>
  <div style={{maxWidth:1280,margin:"auto",padding:14,paddingBottom:40}}>
  {view==="shops"&&<div><button style={btn} onClick={()=>setView("home")}>← Home</button><h2>Ella Shops ({sellers.length})</h2>
   <div style={{display:"flex",flexWrap:"wrap"}}>{CATS.map(c=><button key={c} style={{...btn,background:cat===c?"#ff6a00":"#fff",color:cat===c?"#fff":"#000"}} onClick={()=>setCat(c)}>{CAT_LABEL[c]}</button>)}</div>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16,marginTop:12}}>
    {sellers.filter(s=>cat==="All"||s.category===cat).map((s,i)=>shopCard(s,i))}</div></div>}
  {view==="categories"&&<div><button style={btn} onClick={()=>setView("home")}>← Home</button><h2>Ella Categories</h2>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:16}}>
    {CATS.slice(1).map(c=><div key={c} onClick={()=>{setCat(c);setSearch("");setView("home")}} style={{...card,textAlign:"center",cursor:"pointer",margin:0}}>
     <img src={CAT_IMG[c]} style={{width:150,height:150,objectFit:"cover",borderRadius:"50%"}}/>
     <h3>{CAT_LABEL[c]}</h3><p>{CAT_SUB[c]}</p><b>{products.filter(p=>p.category===c).length} Product</b></div>)}
   </div></div>}
  {view==="home"&&<div>
   <div style={{display:"flex",flexWrap:"wrap",gap:24,alignItems:"center",background:"linear-gradient(115deg,#eaf3ff,#fff 45%,#ffe3c7)",padding:"30px 28px"}}>
    <div style={{flex:"1 1 340px"}}>
     <div style={{fontSize:"clamp(48px,7vw,84px)",fontWeight:900,fontStyle:"italic",lineHeight:1}}><span style={{color:"#123a7a"}}>ASK</span><span style={{color:"#ff6a00"}}>ME</span><span style={{color:"#e91e63"}}>4U</span></div>
     <div style={{fontSize:"clamp(26px,4vw,40px)",fontWeight:800,color:"#123a7a"}}>Keliddu Ella Sigatte <span style={{color:"#ff6a00"}}>•</span></div>
     <div style={{fontSize:"clamp(24px,4vw,36px)",fontWeight:800,marginTop:14}}>Swalpa Kelasa, <span style={{color:"#ff6a00"}}>Ellarigu Anukula</span></div>
     <p style={{color:"#444",fontSize:17}}>Nimma oorina angadigalu, hotels matthu services - okkade search nalli.</p>
     <div style={{display:"flex",background:"#fff",borderRadius:14,padding:5,boxShadow:"0 6px 20px rgba(0,0,0,.12)",maxWidth:560}}>
      <input style={{flex:1,border:"none",outline:"none",padding:12,fontSize:16,minWidth:110}} placeholder="🔍 Enu beku? Search madi..." value={search} onChange={e=>setSearch(e.target.value)}/>
      <select style={{border:"none",background:"#243b9b",color:"#fff",borderRadius:10,fontWeight:"bold"}} value={cat} onChange={e=>setCat(e.target.value)}>
       {CATS.map(c=><option key={c} value={c}>{CAT_LABEL[c]}</option>)}</select>
      <button style={{border:"none",background:"linear-gradient(90deg,#e91e63,#ff6a00)",color:"#fff",borderRadius:10,padding:"0 20px",fontWeight:"bold",cursor:"pointer"}}>🔍 Search</button></div>
     <p>Popular: {["Biryani","Footwear","Electronics","Fashion","Mobile"].map(x=><button key={x} style={{...btn,borderRadius:20,padding:"5px 12px"}} onClick={()=>setSearch(x)}>{x}</button>)}</p>
     <button style={{...btn,background:"#243b9b",color:"#fff",padding:"15px 26px",fontSize:17}} onClick={()=>setView("shops")}>🛍️ Order Madi →</button>
     <button style={{...btn,padding:"15px 26px",fontSize:17,color:"#ff6a00",border:"2px solid #ff6a00"}} onClick={()=>setView("seller")}>🏪 Seller Add Agi →</button>
     <p style={{fontWeight:"bold",color:"#123a7a"}}>✔ Fast Delivery | <span style={{color:"#ff6a00"}}>✔ Trusted Shops</span> | ✔ Easy Payments</p>
    </div>
    <div style={{flex:"1 1 320px",position:"relative"}}>
     <img src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=900&auto=format&fit=crop" style={{width:"100%",height:360,objectFit:"cover",borderRadius:"50% 46% 52% 48%",border:"12px solid #ff6a00",borderLeftColor:"#243b9b"}}/>
     <div style={{position:"absolute",top:6,right:8,background:"#fff",borderRadius:14,padding:12,fontWeight:"bold",textAlign:"center",boxShadow:"0 6px 20px rgba(0,0,0,.16)"}}>🛵<br/>Fast Delivery<br/><small>30-45 mins</small></div>
     <div style={{position:"absolute",top:"46%",right:2,background:"#fff",borderRadius:14,padding:12,fontWeight:"bold",textAlign:"center",boxShadow:"0 6px 20px rgba(0,0,0,.16)"}}>🏪<br/>{sellers.length}+ Shops<br/><small>Nimma Hatti</small></div>
     <div style={{position:"absolute",bottom:8,left:2,background:"#fff",borderRadius:14,padding:12,fontWeight:"bold",textAlign:"center",boxShadow:"0 6px 20px rgba(0,0,0,.16)"}}>📍<br/>Near You</div>
    </div></div>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:26}}><h2>Categories</h2>
    <button style={{...btn,color:"#243b9b",border:"none",fontSize:16}} onClick={()=>setView("categories")}>View All ›</button></div>
   <div style={{display:"flex",gap:18,overflowX:"auto",padding:"8px 4px 16px"}}>
    {CATS.slice(1).map(c=><div key={c} onClick={()=>setCat(c)} style={{textAlign:"center",cursor:"pointer",minWidth:130}}>
     <img src={CAT_IMG[c]} style={{width:128,height:128,objectFit:"cover",borderRadius:"50%",border:cat===c?"5px solid #ff6a00":"5px solid #ffe9d6"}}/>
     <div style={{fontWeight:900,fontSize:18,marginTop:6}}>{CAT_LABEL[c]}</div><small style={{color:"#666"}}>{CAT_SUB[c]}</small></div>)}
   </div>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"end"}}><div><h2 style={{marginBottom:2}}>Featured Shops</h2><small>Ee dinada special offers</small></div>
    <button style={{...btn,color:"#243b9b",border:"none",fontSize:16}} onClick={()=>{setCat("All");setView("shops")}}>View All Shops ›</button></div>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:16,marginTop:12}}>
    {sellers.slice(0,6).map((s,i)=>shopCard(s,i))}
   </div>
   <div style={{background:"linear-gradient(90deg,#243b9b,#e91e63,#ff6a00)",color:"#fff",borderRadius:22,padding:28,marginTop:30,textAlign:"center"}}>
    <h2 style={{margin:4}}>🎁 ₹499 Mele FREE Delivery!</h2><p>Buy 1 Get 1, 10% Off, 20% Off offers ella shop alli ide</p>
    <button style={{...btn,padding:"12px 28px",fontSize:17}} onClick={()=>setView("shops")}>Eega Order Madi →</button></div>
   <h2 style={{marginTop:30}}>Products {search&&<small>• {shown.length} product, {searchSellers.length} seller</small>}</h2>
   {shown.length===0&&<p>Product siglilla 😅</p>}
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:12}}>
    {shown.map(p=><div key={p.id} style={card}>
     <img src={p.img||CAT_IMG[p.category]||CAT_IMG.All} style={{width:"100%",height:180,objectFit:"cover",borderRadius:12}}/>
     <h3>{p.emoji||""} {p.name} {p.qtyText}</h3><p>🏪 {p.shop} • {CAT_LABEL[p.category]||p.category}</p>
     {p.offer==="bogo"&&<p style={{color:"green",fontWeight:"bold"}}>🎁 Buy 1 Get 1 Free</p>}
     {(p.offer==="10"||p.offer==="20")&&<p style={{color:"green",fontWeight:"bold"}}>🎁 {p.offer}% Off</p>}
     <b style={{fontSize:22}}>₹{p.price}</b><br/>
     <button style={{...btn,background:"linear-gradient(90deg,#243b9b,#ff6a00)",color:"#fff",width:"94%"}} onClick={()=>setCart({...cart,[p.id]:(cart[p.id]||0)+1})}>Add to Cart</button>
    </div>)}
   </div>
   <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:12,marginTop:30}}>
    {[["🛵 Fast Delivery","30-45 mins alli manege"],["🏪 Trusted Shops","Nimma oorina angadigalu"],["💵 Easy Payment","UPI athava Cash on Delivery"],["📍 Live Tracking","Delivery boy location nodi"]].map(x=>
     <div key={x[0]} style={{...card,textAlign:"center",margin:0}}><h3>{x[0]}</h3><p>{x[1]}</p></div>)}
   </div></div>}
  {view==="cart"&&<div style={{maxWidth:640,margin:"auto"}}><h3>Cart Bill</h3>
   {cartItems.map(i=><div key={i.id} style={card}><b>{i.name} {i.qtyText}</b> 🏪{i.shop} x{i.qty} = ₹{i.gross}
    {i.disc>0&&<div style={{color:"green"}}>🎁 Discount -₹{i.disc}</div>}
    <button style={btn} onClick={()=>setCart({...cart,[i.id]:Math.max(0,i.qty-1)})}>-</button>
    <button style={btn} onClick={()=>setCart({...cart,[i.id]:i.qty+1})}>+</button></div>)}
   <p>Product: ₹{gross}<br/>Discount: -₹{discount}<br/>Delivery: ₹{delivery}<br/><b>Total: ₹{total}</b></p>
   <input style={inp} placeholder="Nimma hesaru" onChange={e=>setCf({...cf,name:e.target.value})}/>
   <input style={inp} placeholder="10 digit phone" onChange={e=>setCf({...cf,phone:e.target.value})}/>
   <input style={inp} placeholder="Full address" onChange={e=>setCf({...cf,address:e.target.value})}/>
   <button style={btn} onClick={()=>gps((lat,lng)=>setCf({...cf,lat,lng}))}>📍 GPS Hakki</button><p>Distance: {km.toFixed(1)} km</p>
   <button style={{...btn,background:payMethod==="upi"?"#673ab7":"#fff",color:payMethod==="upi"?"#fff":"#000"}} onClick={()=>setPayMethod("upi")}>📱 UPI (PAID)</button>
   <button style={{...btn,background:payMethod==="cod"?"red":"#fff",color:payMethod==="cod"?"#fff":"#000"}} onClick={()=>setPayMethod("cod")}>💵 Cash on Delivery</button><br/>
   {payMethod==="upi"&&<a href={`upi://pay?pa=${UPI}&pn=ASKME4U&am=${total}&cu=INR`}><button style={{...btn,background:"#673ab7",color:"#fff"}}>UPI Pay ₹{total}</button></a>}
   <button style={{...btn,background:"green",color:"#fff",width:"95%"}} onClick={placeOrder}>Order Confirm</button></div>}
  {view==="success"&&lastOrder&&<div style={{textAlign:"center",maxWidth:560,margin:"auto"}}><h3>🎉 Order Confirmation</h3>
   <p>{lastOrder.id}<br/>₹{lastOrder.total}<br/>{lastOrder.status}</p>{payBadge(lastOrder)}<br/>
   <button style={{...btn,background:"#000",color:"#fff"}} onClick={()=>printBill(lastOrder)}>🧾 Invoice Print</button>
   <button style={btn} onClick={()=>setView("track")}>📍 Track</button></div>}
  {view==="seller"&&<div style={{maxWidth:760,margin:"auto"}}>
   {!seller?<div><h3>Seller Login / Sign Up</h3>
    <input style={inp} placeholder="Shop hesaru (Sign Up)" onChange={e=>setSf({...sf,shop:e.target.value})}/>
    <select style={inp} value={sf.category} onChange={e=>setSf({...sf,category:e.target.value})}>{CATS.slice(1).map(c=><option key={c} value={c}>{CAT_LABEL[c]}</option>)}</select>
    <input style={inp} placeholder="WhatsApp number" onChange={e=>setSf({...sf,phone:e.target.value})}/>
    <input style={inp} type="password" placeholder="Password" onChange={e=>setSf({...sf,pass:e.target.value})}/>
    <button style={btn} onClick={()=>gps((lat,lng)=>{setSf({...sf,lat,lng});alert("GPS save aaytu")})}>📍 Shop GPS</button><br/>
    <button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={signup}>Sign Up</button><button style={btn} onClick={login}>Login</button></div>
   :<div><h3>{seller.shop} ({CAT_LABEL[seller.category]})</h3><button style={btn} onClick={()=>setSeller(null)}>Logout</button>
    <h4>📚 Catalog - Click Madi, Price Hakki</h4>
    <input style={inp} placeholder="🔍 Catalog hudki" value={catSearch} onChange={e=>setCatSearch(e.target.value)}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))",gap:8}}>
     {[...PRESET,...catalog].filter(c=>(c.category===seller.category||catSearch)&&(!catSearch||c.name.toLowerCase().includes(catSearch.toLowerCase()))).map((c,i)=>
      <button key={i} style={{...btn,padding:12}} onClick={()=>{setPf({...pf,name:c.name,qtyText:c.qtyText||"",category:c.category,img:c.img||"",emoji:c.emoji||"🛒",barcode:c.barcode||"",price:""});setScanMsg("✅ "+c.name+" select, price hakki")}}>
       <div style={{fontSize:34}}>{c.emoji||"🛒"}</div>{c.name}<br/><small>{c.qtyText}</small></button>)}
    </div>
    <h4>📷 Barcode Scan</h4><video ref={videoRef} style={{width:"100%",borderRadius:12}} playsInline muted></video>
    <button style={{...btn,background:"#000",color:"#fff",width:"95%"}} onClick={scan}>📷 Barcode Scan Madi</button><p>{scanMsg}</p>
    <h4>🧾 Bill Scan</h4><input style={inp} type="file" accept="image/*" capture="environment" onChange={e=>billScan(e.target.files[0])}/><p>{billMsg}</p>
    {billItems.map((b,i)=><div key={i} style={{display:"flex",gap:6,margin:6}}>
     <input style={{flex:2,padding:10}} value={b.name} onChange={e=>setBillItems(billItems.map((x,j)=>j===i?{...x,name:e.target.value}:x))}/>
     <input style={{flex:1,padding:10}} type="number" value={b.price} onChange={e=>setBillItems(billItems.map((x,j)=>j===i?{...x,price:Number(e.target.value)}:x))}/>
     <button style={btn} onClick={()=>setBillItems(billItems.filter((_,j)=>j!==i))}>❌</button></div>)}
    {billItems.length>0&&<button style={{...btn,background:"green",color:"#fff",width:"95%"}} onClick={addBillItems}>✅ Bill Ella Add ({billItems.length})</button>}
    <h4>✍️ Manual Add</h4>{pf.img?<img src={pf.img} style={{width:140,height:140,objectFit:"contain"}}/>:<div style={{fontSize:60}}>{pf.emoji}</div>}
    <input style={inp} placeholder="Barcode number" value={pf.barcode} onChange={e=>setPf({...pf,barcode:e.target.value})}/>
    <button style={btn} onClick={()=>lookupBarcode(pf.barcode)}>Barcode Search</button>
    <input style={inp} placeholder="Product hesaru" value={pf.name} onChange={e=>setPf({...pf,name:e.target.value})}/>
    <input style={inp} placeholder="Quantity / Size ex: 1kg / 8 Size" value={pf.qtyText} onChange={e=>setPf({...pf,qtyText:e.target.value})}/>
    <select style={inp} value={pf.category} onChange={e=>setPf({...pf,category:e.target.value})}>{CATS.slice(1).map(c=><option key={c} value={c}>{CAT_LABEL[c]}</option>)}</select>
    <input style={inp} placeholder="Photo link (optional)" value={pf.img} onChange={e=>setPf({...pf,img:e.target.value})}/>
    <select style={inp} value={pf.offer} onChange={e=>setPf({...pf,offer:e.target.value})}><option value="none">No Offer</option><option value="bogo">Buy 1 Get 1</option><option value="10">10% Off</option><option value="20">20% Off</option></select>
    <input style={{...inp,fontSize:20}} type="number" placeholder="💰 Price hakki" value={pf.price} onChange={e=>setPf({...pf,price:e.target.value})}/>
    <button style={{...btn,background:"green",color:"#fff",width:"95%"}} onClick={addProduct}>✅ Product Add Madi</button>
    <h4>🔍 Ella Seller Search</h4><input style={inp} placeholder="Product hesaru" value={search} onChange={e=>setSearch(e.target.value)}/>
    {search&&shown.map(p=><div key={p.id} style={card}><b>{p.name}</b> ₹{p.price}<br/>🏪 {p.shop}</div>)}
    <h4>Nimma Orders</h4>{orders.filter(o=>o.sellerId===seller.id).map(o=>orderCard(o,"seller"))}
   </div>}</div>}
  {view==="dboy"&&<div style={{maxWidth:640,margin:"auto"}}>
   {!dboy?<div><h3>🚴 Delivery Boy Login / Sign Up</h3>
    <input style={inp} placeholder="Hesaru (Sign Up)" onChange={e=>setDf({...df,name:e.target.value})}/>
    <input style={inp} placeholder="Phone" onChange={e=>setDf({...df,phone:e.target.value})}/>
    <input style={inp} type="password" placeholder="Password" onChange={e=>setDf({...df,pass:e.target.value})}/>
    <button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={dSignup}>Sign Up</button><button style={btn} onClick={dLogin}>Login</button></div>
   :<div><h3>🚴 {dboy.name}</h3><button style={btn} onClick={()=>setDboy(null)}>Logout</button>
    {orders.filter(o=>o.deliveryBoyId===dboy.id).map(o=><div key={o.id}>{orderCard(o,"dboy")}
     {o.status!=="Out for Delivery"&&o.status!=="Delivered"&&<button style={{...btn,background:"#ff7a00",color:"#fff",width:"95%"}} onClick={()=>startTracking(o,dboy.name)}>🚴 Delivery Start GPS</button>}</div>)}
   </div>}</div>}
  {view==="track"&&<div style={{maxWidth:640,margin:"auto"}}><h3>📍 Tracking</h3>
   <input style={inp} placeholder="Phone number" value={trackPhone} onChange={e=>setTrackPhone(e.target.value)}/>
   {orders.filter(o=>o.phone===trackPhone).map(o=>orderCard(o,"customer"))}</div>}
  {view==="admin"&&<div style={{maxWidth:640,margin:"auto"}}>
   {!admin?<div style={{textAlign:"center"}}><h3>🔐 Admin Login</h3>
    <input style={inp} type="password" placeholder="Admin password hakki" value={adminPass} onChange={e=>setAdminPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&adminLogin()}/>
    <button style={{...btn,background:"#123a7a",color:"#fff",width:"95%",padding:14}} onClick={adminLogin}>🔐 Login</button></div>
   :<div><h3>Admin</h3><button style={btn} onClick={()=>{setAdmin(false);setAdminPass("")}}>Logout</button>
    <p>Sellers: {sellers.length}<br/>Delivery Boys: {dboys.length}<br/>Products: {products.length}<br/>Orders: {orders.length}<br/>Commission: ₹{Math.round(orders.reduce((s,o)=>s+o.productTotal,0)*.1)}</p>
    <h4>Ella Sellers</h4>{sellers.map(s=><div key={s.id} style={card}>🏪 <b>{s.shop}</b> • {CAT_LABEL[s.category]}<br/>📞 {s.phone}</div>)}
    <h4>Ella Orders</h4>
    {orders.map(o=><div key={o.id}>{orderCard(o,"admin")}
     <select style={inp} value={o.status} onChange={e=>updOrder(o.id,{status:e.target.value})}>
      <option>Order Placed</option><option>Accepted</option><option>Packing</option><option>Assigned to Delivery Boy</option><option>Out for Delivery</option><option>Delivered</option><option>Cancelled</option></select></div>)}
   </div>}</div>}
  </div>
  <div style={{background:"#123a7a",color:"#fff",padding:"34px 20px 90px",textAlign:"center"}}>
   <div style={{fontSize:34,fontWeight:900,fontStyle:"italic"}}>ASK<span style={{color:"#ff6a00"}}>ME</span><span style={{color:"#ff4d94"}}>4U</span></div>
   <p>Keliddu Ella Sigatte • Swalpa Kelasa, Ellarigu Anukula</p>
   <p><button style={{...nav,color:"#fff"}} onClick={()=>setView("home")}>Home</button>
    <button style={{...nav,color:"#fff"}} onClick={()=>setView("shops")}>Shops</button>
    <button style={{...nav,color:"#fff"}} onClick={()=>setView("categories")}>Categories</button>
    <button style={{...nav,color:"#fff"}} onClick={()=>setView("seller")}>Seller</button>
    <button style={{...nav,color:"#fff"}} onClick={()=>setView("track")}>Track</button></p>
   <p>📞 9008193764 • 💬 WhatsApp Order</p><small>© ASKME4U</small></div>
  <a href="https://wa.me/919008193764" target="_blank" style={{position:"fixed",right:16,bottom:16,background:"#25D366",color:"#fff",padding:"13px 20px",borderRadius:30,fontWeight:"bold",textDecoration:"none",zIndex:20}}>💬 WhatsApp</a>
 </div>
}
