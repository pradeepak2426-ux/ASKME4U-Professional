import { useState, useEffect, useRef } from "react";
const UPI="9008193764@ybl";
const CATS=["All","Kirana","Grocery","Cloth","Hotel","Medical","Other"];
const PRESET=[
 {name:"Akki Rice",qtyText:"1kg",category:"Kirana",emoji:"🍚"},{name:"Atta",qtyText:"1kg",category:"Kirana",emoji:"🌾"},
 {name:"Sakkare Sugar",qtyText:"1kg",category:"Kirana",emoji:"🧂"},{name:"Sunflower Enne Oil",qtyText:"1L",category:"Kirana",emoji:"🛢️"},
 {name:"Toor Bele Dal",qtyText:"1kg",category:"Kirana",emoji:"🫘"},{name:"Tea Powder",qtyText:"250g",category:"Kirana",emoji:"🍵"},
 {name:"Coffee Powder",qtyText:"200g",category:"Kirana",emoji:"☕"},{name:"Biscuit",qtyText:"1 Packet",category:"Kirana",emoji:"🍪"},
 {name:"Soap",qtyText:"100g",category:"Kirana",emoji:"🧼"},{name:"Shampoo",qtyText:"180ml",category:"Kirana",emoji:"🧴"},
 {name:"Toothpaste",qtyText:"150g",category:"Kirana",emoji:"🪥"},{name:"Salt Uppu",qtyText:"1kg",category:"Kirana",emoji:"🧂"},
 {name:"Haldi Powder",qtyText:"100g",category:"Grocery",emoji:"🟡"},{name:"Chilli Powder",qtyText:"100g",category:"Grocery",emoji:"🌶️"},
 {name:"Onion Eerulli",qtyText:"1kg",category:"Grocery",emoji:"🧅"},{name:"Potato Aalugadde",qtyText:"1kg",category:"Grocery",emoji:"🥔"},
 {name:"Tomato",qtyText:"1kg",category:"Grocery",emoji:"🍅"},{name:"Banana Balehannu",qtyText:"1 Dozen",category:"Grocery",emoji:"🍌"},
 {name:"Milk Haalu",qtyText:"500ml",category:"Grocery",emoji:"🥛"},{name:"Egg Motte",qtyText:"12",category:"Grocery",emoji:"🥚"},
 {name:"T-Shirt",qtyText:"L Size",category:"Cloth",emoji:"👕"},{name:"Shirt",qtyText:"L Size",category:"Cloth",emoji:"👔"},
 {name:"Pant Jeans",qtyText:"32",category:"Cloth",emoji:"👖"},{name:"Saree",qtyText:"Free Size",category:"Cloth",emoji:"🥻"},
 {name:"Chicken Biryani",qtyText:"1 Plate",category:"Hotel",emoji:"🍗"},{name:"Veg Biryani",qtyText:"1 Plate",category:"Hotel",emoji:"🍛"},
 {name:"Masala Dosa",qtyText:"1",category:"Hotel",emoji:"🥞"},{name:"Idli Vada",qtyText:"1 Plate",category:"Hotel",emoji:"🍽️"},
 {name:"Paracetamol",qtyText:"10 Tablet",category:"Medical",emoji:"💊"},{name:"ORS",qtyText:"1 Packet",category:"Medical",emoji:"🧃"}
];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
function dist(a,b,c,d){if(!a||!c)return 1;const R=6371,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180;const h=Math.sin(x/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)**2;return R*2*Math.asin(Math.sqrt(h))}
function lineCalc(p,q){let gross=p.price*q,disc=0;if(p.offer==="bogo")disc=Math.floor(q/2)*p.price;if(p.offer==="10")disc=Math.round(gross*.1);if(p.offer==="20")disc=Math.round(gross*.2);return{gross,disc,net:gross-disc}}
function printBill(o){
 const w=window.open("","_blank");
 const rows=o.items.map(i=>`<tr><td>${i.name} ${i.qtyText||""} x${i.qty}</td><td align="right">₹${i.gross}</td></tr>${i.disc?`<tr><td>Offer Discount</td><td align="right">-₹${i.disc}</td></tr>`:""}`).join("");
 const pay=o.paid?`<h2>✅ PAID</h2>`:`<h2>💵 CASH ON DELIVERY</h2><h3>Collect: ₹${o.total}</h3>`;
 w.document.write(`<html><head><title>Invoice</title><style>@page{size:58mm auto;margin:2mm}body{font-family:monospace;width:54mm;font-size:12px}table{width:100%}h3,h2,p{text-align:center;margin:3px}</style></head><body>
 <h3>${o.shop}</h3><p>ASKME4U Invoice</p><p>Order: ${o.id}<br>${o.date}</p><hr><table>${rows}</table><hr>
 <table><tr><td>Product Total</td><td align="right">₹${o.productTotal}</td></tr>
 <tr><td>Delivery</td><td align="right">₹${o.delivery}</td></tr>
 <tr><td><b>TOTAL</b></td><td align="right"><b>₹${o.total}</b></td></tr></table><hr>${pay}<hr>
 <p style="text-align:left">Customer: ${o.customer}<br>Phone: ${o.phone}<br>Address: ${o.address}<br>Status: ${o.status}<br>Delivery: ${o.deliveryName||"Seller"}</p>
 <p>Thank You!</p><script>window.print()</script></body></html>`);
 w.document.close();
}
export default function App(){
 const [view,setView]=useState("home");
 const [cat,setCat]=useState("All");
 const [search,setSearch]=useState("");
 const [catSearch,setCatSearch]=useState("");
 const [sellers,setSellers]=useState(()=>load("ask_sellers",[
  {id:1,shop:"Fresh Kirana Store",phone:"9000000001",pass:"1234",category:"Kirana",lat:0,lng:0},
  {id:2,shop:"Trendy Dress Point",phone:"9000000002",pass:"1234",category:"Cloth",lat:0,lng:0}]));
 const [dboys,setDboys]=useState(()=>load("ask_dboys",[]));
 const [products,setProducts]=useState(()=>load("ask_products",[
  {id:1,sellerId:1,shop:"Fresh Kirana Store",name:"Rice",qtyText:"5kg",price:299,category:"Kirana",offer:"none",img:"",barcode:""},
  {id:2,sellerId:2,shop:"Trendy Dress Point",name:"T-Shirt",qtyText:"L Size",price:499,category:"Cloth",offer:"bogo",img:"",barcode:""}]));
 const [orders,setOrders]=useState(()=>load("ask_orders",[]));
 const [catalog,setCatalog]=useState(()=>load("ask_catalog",[]));
 const [cart,setCart]=useState({});
 const [seller,setSeller]=useState(null);
 const [dboy,setDboy]=useState(null);
 const [sf,setSf]=useState({shop:"",phone:"",pass:"",category:"Kirana",lat:0,lng:0});
 const [df,setDf]=useState({name:"",phone:"",pass:""});
 const [pf,setPf]=useState({name:"",qtyText:"",price:"",category:"Kirana",offer:"none",img:"",barcode:"",emoji:"🛒"});
 const [cf,setCf]=useState({name:"",phone:"",address:"",lat:0,lng:0});
 const [payMethod,setPayMethod]=useState("cod");
 const [trackPhone,setTrackPhone]=useState("");
 const [lastOrder,setLastOrder]=useState(null);
 const [scanMsg,setScanMsg]=useState("");
 const [billItems,setBillItems]=useState([]);
 const [billMsg,setBillMsg]=useState("");
 const videoRef=useRef(null);
 const watchRef=useRef(null);
 useEffect(()=>save("ask_sellers",sellers),[sellers]);
 useEffect(()=>save("ask_dboys",dboys),[dboys]);
 useEffect(()=>save("ask_products",products),[products]);
 useEffect(()=>save("ask_orders",orders),[orders]);
 useEffect(()=>save("ask_catalog",catalog),[catalog]);
 const gps=(fn)=>navigator.geolocation.getCurrentPosition(p=>fn(p.coords.latitude,p.coords.longitude),()=>alert("GPS Allow madi"));
 const cartItems=Object.entries(cart).map(([id,qty])=>{const p=products.find(x=>x.id==id);return p?{...p,qty,...lineCalc(p,qty)}:null}).filter(Boolean);
 const gross=cartItems.reduce((s,i)=>s+i.gross,0);
 const discount=cartItems.reduce((s,i)=>s+i.disc,0);
 const productTotal=gross-discount;
 const firstSeller=sellers.find(s=>s.id===cartItems[0]?.sellerId);
 const km=cf.lat&&firstSeller&&firstSeller.lat?dist(cf.lat,cf.lng,firstSeller.lat,firstSeller.lng):1;
 const delivery=cartItems.length?(productTotal>=499?0:km<=2?20:km<=5?40:60):0;
 const total=productTotal+delivery;
 const shown=products.filter(p=>(cat==="All"||p.category===cat)&&(!search||(p.name+" "+p.shop+" "+p.category+" "+(p.barcode||"")).toLowerCase().includes(search.toLowerCase())));
 const searchSellers=[...new Set(shown.map(p=>p.shop))];
 function updOrder(id,patch){setOrders(prev=>prev.map(o=>o.id===id?{...o,...patch}:o))}
 function startTracking(o,name){
  updOrder(o.id,{status:"Out for Delivery",deliveryName:name});
  if(watchRef.current)navigator.geolocation.clearWatch(watchRef.current);
  watchRef.current=navigator.geolocation.watchPosition(p=>{
   setOrders(prev=>prev.map(x=>x.id===o.id?{...x,dLat:p.coords.latitude,dLng:p.coords.longitude}:x));
  },()=>alert("GPS Allow madi"),{enableHighAccuracy:true});
  alert("🚴 Live tracking start aaytu!");
 }
 function deliver(o){
  if(!o.paid&&!o.cashCollected)return alert("Modalu cash collect madi! Collect: ₹"+o.total);
  if(watchRef.current)navigator.geolocation.clearWatch(watchRef.current);
  updOrder(o.id,{status:"Delivered"});alert("✅ Delivered!");
 }
 function signup(){
  if(!sf.shop||sf.phone.length<10||!sf.pass)return alert("Shop, 10 digit phone, password hakki");
  if(sellers.find(s=>s.phone===sf.phone))return alert("Ee number already ide, Login madi");
  const s={...sf,id:Date.now()};setSellers([...sellers,s]);setSeller(s);setPf({...pf,category:sf.category});alert("Seller account ready!");
 }
 function login(){
  const s=sellers.find(x=>x.phone===sf.phone&&x.pass===sf.pass);
  if(!s)return alert("Phone athava password tappu");setSeller(s);setPf({...pf,category:s.category});
 }
 function dSignup(){
  if(!df.name||df.phone.length<10||!df.pass)return alert("Hesaru, 10 digit phone, password hakki");
  if(dboys.find(s=>s.phone===df.phone))return alert("Already ide, Login madi");
  const d={...df,id:Date.now()};setDboys([...dboys,d]);setDboy(d);alert("Delivery Boy account ready!");
 }
 function dLogin(){
  const d=dboys.find(x=>x.phone===df.phone&&x.pass===df.pass);
  if(!d)return alert("Phone athava password tappu");setDboy(d);
 }
 async function lookupBarcode(code){
  if(!code)return;setScanMsg("Barcode: "+code+" hudkuta ide...");
  const local=[...catalog,...products].find(c=>c.barcode===code);
  if(local){setPf({...pf,name:local.name,qtyText:local.qtyText||"",category:local.category||seller.category,img:local.img||"",emoji:local.emoji||"🛒",barcode:code,price:""});setScanMsg("✅ Catalog alli siktu! Kevala price hakki");return}
  try{
   const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json`);
   const j=await r.json();
   if(j.status===1&&j.product){
    const p=j.product;
    setPf({...pf,barcode:code,name:(p.brands?p.brands+" ":"")+(p.product_name||""),qtyText:p.quantity||"",img:p.image_front_url||"",price:""});
    setScanMsg("✅ Product siktu! Kevala price hakki");
   }else{setPf({...pf,barcode:code});setScanMsg("Siglilla. Modala sala hesaru hakki, next sala automatic")}
  }catch{setPf({...pf,barcode:code});setScanMsg("Internet illa. Manual hakki")}
 }
 async function scan(){
  if(!("BarcodeDetector" in window)){const code=prompt("Barcode number type madi");if(code)lookupBarcode(code.trim());return}
  try{
   const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});
   videoRef.current.srcObject=stream;await videoRef.current.play();
   const det=new window.BarcodeDetector({formats:["ean_13","ean_8","upc_a","upc_e","code_128"]});
   setScanMsg("📷 Barcode camera ge torsuthiri...");
   const timer=setInterval(async()=>{
    try{const codes=await det.detect(videoRef.current);
     if(codes.length){clearInterval(timer);stream.getTracks().forEach(t=>t.stop());lookupBarcode(codes[0].rawValue)}
    }catch{}
   },500);
   setTimeout(()=>{clearInterval(timer);stream.getTracks().forEach(t=>t.stop())},30000);
  }catch{alert("Camera Allow madi")}
 }
 async function billScan(file){
  if(!file)return;setBillMsg("🧾 Bill oduta ide... swalpa wait madi");
  try{
   if(!window.Tesseract)await new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";s.onload=res;s.onerror=rej;document.body.appendChild(s)});
   const r=await window.Tesseract.recognize(file,"eng");
   const items=r.data.text.split("\n").map(line=>{
    const m=line.trim().match(/^(.{3,}?)\s+(?:x\s*\d+\s+)?(?:Rs\.?|₹)?\s*(\d+(?:\.\d{1,2})?)$/i);
    return m?{name:m[1].replace(/[^a-zA-Z0-9 ]/g,"").trim(),price:Number(m[2])}:null;
   }).filter(x=>x&&x.name.length>2&&x.price>0&&x.price<100000);
   setBillItems(items);setBillMsg(items.length?"✅ "+items.length+" product siktu, check madi Add madi":"Product siglilla, clear photo hakki");
  }catch{setBillMsg("Bill scan fail, internet check madi")}
 }
 function addBillItems(){
  const news=billItems.map((b,i)=>({id:Date.now()+i,sellerId:seller.id,shop:seller.shop,name:b.name,qtyText:"",price:b.price,category:seller.category,offer:"none",img:"",barcode:"",emoji:"🧾"}));
  setProducts([...news,...products]);setBillItems([]);alert(news.length+" product add aaytu!");
 }
 function addProduct(){
  if(!pf.name||!pf.price)return alert("Product hesaru mattu price hakki");
  const p={...pf,id:Date.now(),price:Number(pf.price),sellerId:seller.id,shop:seller.shop};
  setProducts([p,...products]);
  if(pf.barcode&&!catalog.find(c=>c.barcode===pf.barcode))
   setCatalog([...catalog,{barcode:pf.barcode,name:pf.name,qtyText:pf.qtyText,category:pf.category,img:pf.img,emoji:pf.emoji}]);
  setPf({name:"",qtyText:"",price:"",category:seller.category,offer:"none",img:"",barcode:"",emoji:"🛒"});setScanMsg("");
  alert("Product add aaytu!");
 }
 function placeOrder(){
  if(!cartItems.length)return alert("Cart khali ide");
  if(!cf.name||cf.phone.length<10||!cf.address)return alert("Name, 10 digit phone, address full hakki");
  const paid=payMethod==="upi";
  const o={id:"ORD"+Date.now().toString().slice(-6),date:new Date().toLocaleString(),shop:cartItems[0].shop,sellerId:cartItems[0].sellerId,
   customer:cf.name,phone:cf.phone,address:cf.address,custLat:cf.lat,custLng:cf.lng,items:cartItems,gross,discount,productTotal,delivery,total,
   status:"Order Placed",paid,payment:paid?"PAID":"Cash on Delivery",cashCollected:false,deliveryName:"",deliveryBoyId:null,dLat:0,dLng:0};
  setOrders([o,...orders]);setLastOrder(o);setCart({});setView("success");
 }
 const btn={padding:"10px 14px",margin:4,borderRadius:20,border:"1px solid #ddd",background:"#fff",fontWeight:"bold"};
 const inp={display:"block",width:"92%",padding:12,margin:"8px auto",borderRadius:10,border:"1px solid #ccc"};
 const card={border:"1px solid #eee",borderRadius:14,padding:12,margin:10};
 const payBadge=(o)=>o.paid
  ?<div style={{background:"green",color:"#fff",padding:10,borderRadius:10,textAlign:"center",fontWeight:"bold",fontSize:20}}>✅ PAID</div>
  :<div style={{background:"red",color:"#fff",padding:10,borderRadius:10,textAlign:"center",fontWeight:"bold",fontSize:20}}>💵 CASH ON DELIVERY<br/>Collect: ₹{o.total}</div>;
 const orderCard=(o,who)=><div key={o.id} style={card}>
  <b>{o.id}</b> {o.shop}<br/>{o.items?.map(i=>i.name+" x"+i.qty).join(", ")}<br/>
  {o.customer} {o.phone}<br/>{o.address}<br/>Total ₹{o.total} • <b>{o.status}</b>
  {o.deliveryName&&<div>🚴 Delivery: {o.deliveryName}</div>}
  <div style={{margin:"8px 0"}}>{payBadge(o)}</div>
  {o.dLat>0&&<a href={`https://www.google.com/maps?q=${o.dLat},${o.dLng}`} target="_blank"><button style={{...btn,background:"#1565c0",color:"#fff"}}>🗺️ Live Location Nodi</button></a>}
  {who==="seller"&&<div>
   <button style={btn} onClick={()=>updOrder(o.id,{status:"Accepted"})}>✅ Accept</button>
   <button style={btn} onClick={()=>updOrder(o.id,{status:"Packing"})}>📦 Packing</button>
   <select style={inp} value={o.deliveryBoyId||""} onChange={e=>{const d=dboys.find(x=>x.id==e.target.value);updOrder(o.id,{deliveryBoyId:d?d.id:null,deliveryName:d?d.name:"",status:d?"Assigned to Delivery Boy":o.status})}}>
    <option value="">🚴 Delivery Boy Select Madi (illa andre Seller ne)</option>
    {dboys.map(d=><option key={d.id} value={d.id}>{d.name} - {d.phone}</option>)}
   </select>
   {!o.deliveryBoyId&&<button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={()=>startTracking(o,seller.shop+" (Seller)")}>🚴 Naanu Delivery Hogthini</button>}
  </div>}
  {(who==="seller"||who==="dboy")&&o.status==="Out for Delivery"&&<div>
   {!o.paid&&!o.cashCollected&&<button style={{...btn,background:"red",color:"#fff"}} onClick={()=>updOrder(o.id,{cashCollected:true})}>💵 Cash Collect Aaytu ₹{o.total}</button>}
   <button style={{...btn,background:"green",color:"#fff"}} onClick={()=>deliver(o)}>✅ Delivered</button>
  </div>}
  <button style={btn} onClick={()=>printBill(o)}>🖨️ Bill Print</button>
 </div>;
 return <div style={{fontFamily:"sans-serif",maxWidth:600,margin:"auto",padding:12,paddingBottom:90}}>
  <h2 style={{textAlign:"center"}}>🛒 ASKME4U</h2>
  <div style={{textAlign:"center"}}>
   <button style={btn} onClick={()=>setView("home")}>Home</button>
   <button style={btn} onClick={()=>setView("seller")}>Seller</button>
   <button style={btn} onClick={()=>setView("dboy")}>🚴 Delivery</button>
   <button style={btn} onClick={()=>setView("track")}>Track</button>
   <button style={btn} onClick={()=>setView("admin")}>Admin</button>
   <button style={btn} onClick={()=>setView("cart")}>Cart ({cartItems.reduce((s,i)=>s+i.qty,0)})</button>
  </div>

  {view==="home"&&<div>
   <input style={{...inp,fontSize:18}} placeholder="🔍 Product hudki, ex: Soap / Biryani / Rice" value={search} onChange={e=>setSearch(e.target.value)}/>
   {search&&<p style={{textAlign:"center"}}><b>{shown.length} product</b> • <b>{searchSellers.length} seller</b> hatra ide</p>}
   <div style={{overflowX:"auto",whiteSpace:"nowrap",padding:8}}>
    {CATS.map(c=><button key={c} style={{...btn,background:cat===c?"#ff7a00":"#fff",color:cat===c?"#fff":"#000"}} onClick={()=>setCat(c)}>{c}</button>)}
   </div>
   {shown.length===0&&<p style={{textAlign:"center"}}>Product siglilla 😅</p>}
   {shown.map(p=><div key={p.id} style={card}>
    {p.img?<img src={p.img} style={{width:"100%",height:180,objectFit:"contain"}}/>:<div style={{fontSize:70,textAlign:"center"}}>{p.emoji||"🛒"}</div>}
    <h3>{p.name} {p.qtyText}</h3><p>🏪 {p.shop} • {p.category}</p>
    {p.offer==="bogo"&&<p style={{color:"green",fontWeight:"bold"}}>🎁 Buy 1 Get 1 Free</p>}
    {(p.offer==="10"||p.offer==="20")&&<p style={{color:"green",fontWeight:"bold"}}>🎁 {p.offer}% Off</p>}
    <b style={{fontSize:20}}>₹{p.price}</b><br/>
    <button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={()=>setCart({...cart,[p.id]:(cart[p.id]||0)+1})}>Add to Cart</button>
   </div>)}
  </div>}

  {view==="cart"&&<div>
   <h3>Cart Bill</h3>
   {cartItems.map(i=><div key={i.id} style={{borderBottom:"1px solid #eee",padding:10}}>
    <b>{i.name} {i.qtyText}</b> 🏪{i.shop} x{i.qty} = ₹{i.gross}
    {i.disc>0&&<div style={{color:"green"}}>🎁 Offer Discount -₹{i.disc}</div>}
    <button style={btn} onClick={()=>setCart({...cart,[i.id]:Math.max(0,i.qty-1)})}>-</button>
    <button style={btn} onClick={()=>setCart({...cart,[i.id]:i.qty+1})}>+</button>
   </div>)}
   <p>Product Total: ₹{gross}<br/>Offer Discount: -₹{discount}<br/>Delivery: ₹{delivery}<br/><b>Total: ₹{total}</b></p>
   <input style={inp} placeholder="Nimma hesaru" onChange={e=>setCf({...cf,name:e.target.value})}/>
   <input style={inp} placeholder="10 digit phone" onChange={e=>setCf({...cf,phone:e.target.value})}/>
   <input style={inp} placeholder="Full address" onChange={e=>setCf({...cf,address:e.target.value})}/>
   <button style={btn} onClick={()=>gps((lat,lng)=>setCf({...cf,lat,lng}))}>📍 GPS Location Hakki</button>
   <p>Distance: {km.toFixed(1)} km</p>
   <h4>Payment Hege?</h4>
   <button style={{...btn,background:payMethod==="upi"?"#673ab7":"#fff",color:payMethod==="upi"?"#fff":"#000"}} onClick={()=>setPayMethod("upi")}>📱 UPI Pay (PAID)</button>
   <button style={{...btn,background:payMethod==="cod"?"red":"#fff",color:payMethod==="cod"?"#fff":"#000"}} onClick={()=>setPayMethod("cod")}>💵 Cash on Delivery</button><br/>
   {payMethod==="upi"&&<a href={`upi://pay?pa=${UPI}&pn=ASKME4U&am=${total}&cu=INR`}><button style={{...btn,background:"#673ab7",color:"#fff"}}>UPI Pay ₹{total}</button></a>}
   <button style={{...btn,background:"green",color:"#fff",width:"95%"}} onClick={placeOrder}>{payMethod==="upi"?"Payment Done ✅ Order Confirm":"💵 COD Order Confirm"}</button>
  </div>}

  {view==="success"&&lastOrder&&<div style={{textAlign:"center"}}>
   <h3>🎉 Order Confirmation</h3><p>Order ID: {lastOrder.id}<br/>Total: ₹{lastOrder.total}<br/>Status: {lastOrder.status}</p>
   {payBadge(lastOrder)}<br/>
   <button style={{...btn,background:"#000",color:"#fff"}} onClick={()=>printBill(lastOrder)}>🧾 Invoice Print / PDF</button>
   <button style={btn} onClick={()=>setView("track")}>📍 Track Madi</button>
  </div>}

  {view==="seller"&&<div>
   {!seller?<div>
    <h3>Seller Login / Sign Up</h3>
    <input style={inp} placeholder="Shop hesaru (Sign Up ge)" onChange={e=>setSf({...sf,shop:e.target.value})}/>
    <select style={inp} value={sf.category} onChange={e=>setSf({...sf,category:e.target.value})}>
     {CATS.slice(1).map(c=><option key={c}>{c}</option>)}
    </select>
    <input style={inp} placeholder="WhatsApp number" onChange={e=>setSf({...sf,phone:e.target.value})}/>
    <input style={inp} type="password" placeholder="Password" onChange={e=>setSf({...sf,pass:e.target.value})}/>
    <button style={btn} onClick={()=>gps((lat,lng)=>{setSf({...sf,lat,lng});alert("GPS save aaytu")})}>📍 Shop GPS Location Hakki</button><br/>
    <button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={signup}>Sign Up</button>
    <button style={btn} onClick={login}>Login</button>
   </div>:<div>
    <h3>{seller.shop} ({seller.category})</h3>
    <button style={btn} onClick={()=>setSeller(null)}>Logout</button>

    <h4>📚 Seller Catalog - Click Madi, Price Hakki</h4>
    <input style={inp} placeholder="🔍 Catalog alli hudki" value={catSearch} onChange={e=>setCatSearch(e.target.value)}/>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
     {[...PRESET,...catalog].filter(c=>(c.category===seller.category||catSearch)&&(!catSearch||c.name.toLowerCase().includes(catSearch.toLowerCase()))).map((c,i)=>
      <button key={i} style={{...btn,borderRadius:14,padding:12,whiteSpace:"normal"}} onClick={()=>{setPf({...pf,name:c.name,qtyText:c.qtyText||"",category:c.category,img:c.img||"",emoji:c.emoji||"🛒",barcode:c.barcode||"",price:""});setScanMsg("✅ "+c.name+" select aaytu, kevala price hakki")}}>
       <div style={{fontSize:34}}>{c.emoji||"🛒"}</div>{c.name}<br/><small>{c.qtyText}</small>
      </button>)}
    </div>

    <h4>📷 Barcode Scan</h4>
    <video ref={videoRef} style={{width:"100%",borderRadius:12}} playsInline muted></video>
    <button style={{...btn,background:"#000",color:"#fff",width:"95%"}} onClick={scan}>📷 Barcode Scan Madi</button>
    <p>{scanMsg}</p>

    <h4>🧾 Bill Scan - Ella Product Onde Sala</h4>
    <input style={inp} type="file" accept="image/*" capture="environment" onChange={e=>billScan(e.target.files[0])}/>
    <p>{billMsg}</p>
    {billItems.map((b,i)=><div key={i} style={{display:"flex",gap:6,margin:6}}>
     <input style={{flex:2,padding:10,borderRadius:8,border:"1px solid #ccc"}} value={b.name} onChange={e=>setBillItems(billItems.map((x,j)=>j===i?{...x,name:e.target.value}:x))}/>
     <input style={{flex:1,padding:10,borderRadius:8,border:"1px solid #ccc"}} type="number" value={b.price} onChange={e=>setBillItems(billItems.map((x,j)=>j===i?{...x,price:Number(e.target.value)}:x))}/>
     <button style={btn} onClick={()=>setBillItems(billItems.filter((_,j)=>j!==i))}>❌</button>
    </div>)}
    {billItems.length>0&&<button style={{...btn,background:"green",color:"#fff",width:"95%"}} onClick={addBillItems}>✅ Bill Ella Product Add Madi ({billItems.length})</button>}

    <h4>✍️ Manual Product Add</h4>
    {pf.img?<img src={pf.img} style={{width:140,height:140,objectFit:"contain"}}/>:<div style={{fontSize:60}}>{pf.emoji}</div>}
    <input style={inp} placeholder="Barcode number" value={pf.barcode} onChange={e=>setPf({...pf,barcode:e.target.value})}/>
    <button style={btn} onClick={()=>lookupBarcode(pf.barcode)}>Barcode Search</button>
    <input style={inp} placeholder="Product hesaru, ex: Dove Soap" value={pf.name} onChange={e=>setPf({...pf,name:e.target.value})}/>
    <input style={inp} placeholder="Quantity, ex: 100g / 1kg / L Size" value={pf.qtyText} onChange={e=>setPf({...pf,qtyText:e.target.value})}/>
    <select style={inp} value={pf.category} onChange={e=>setPf({...pf,category:e.target.value})}>
     {CATS.slice(1).map(c=><option key={c}>{c}</option>)}
    </select>
    <input style={inp} placeholder="Photo link (optional)" value={pf.img} onChange={e=>setPf({...pf,img:e.target.value})}/>
    <select style={inp} value={pf.offer} onChange={e=>setPf({...pf,offer:e.target.value})}>
     <option value="none">No Offer</option><option value="bogo">Buy 1 Get 1 Free</option>
     <option value="10">10% Off</option><option value="20">20% Off</option>
    </select>
    <input style={{...inp,fontSize:20}} type="number" placeholder="💰 Price matra hakki, ex: 45" value={pf.price} onChange={e=>setPf({...pf,price:e.target.value})}/>
    <button style={{...btn,background:"green",color:"#fff",width:"95%"}} onClick={addProduct}>✅ Product Add Madi</button>

    <h4>🔍 Ella Seller Product Search</h4>
    <input style={inp} placeholder="Product hesaru type madi" value={search} onChange={e=>setSearch(e.target.value)}/>
    {search&&shown.map(p=><div key={p.id} style={card}><b>{p.name} {p.qtyText}</b> - ₹{p.price}<br/>🏪 {p.shop}</div>)}

    <h4>Nimma Orders</h4>
    {orders.filter(o=>o.sellerId===seller.id).map(o=>orderCard(o,"seller"))}
   </div>}
  </div>}

  {view==="dboy"&&<div>
   {!dboy?<div>
    <h3>🚴 Delivery Boy Login / Sign Up</h3>
    <input style={inp} placeholder="Nimma hesaru (Sign Up ge)" onChange={e=>setDf({...df,name:e.target.value})}/>
    <input style={inp} placeholder="Phone number" onChange={e=>setDf({...df,phone:e.target.value})}/>
    <input style={inp} type="password" placeholder="Password" onChange={e=>setDf({...df,pass:e.target.value})}/>
    <button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={dSignup}>Sign Up</button>
    <button style={btn} onClick={dLogin}>Login</button>
   </div>:<div>
    <h3>🚴 {dboy.name}</h3>
    <button style={btn} onClick={()=>setDboy(null)}>Logout</button>
    <h4>Nimma Delivery Orders</h4>
    {orders.filter(o=>o.deliveryBoyId===dboy.id&&o.status!=="Delivered").length===0&&<p>Order illa 😅</p>}
    {orders.filter(o=>o.deliveryBoyId===dboy.id).map(o=><div key={o.id}>
     {orderCard(o,"dboy")}
     {o.status!=="Out for Delivery"&&o.status!=="Delivered"&&<button style={{...btn,background:"#ff7a00",color:"#fff",width:"95%"}} onClick={()=>startTracking(o,dboy.name)}>🚴 Delivery Start - Live GPS</button>}
    </div>)}
   </div>}
  </div>}

  {view==="track"&&<div>
   <h3>📍 Order Tracking</h3>
   <input style={inp} placeholder="Nimma phone number" value={trackPhone} onChange={e=>setTrackPhone(e.target.value)}/>
   {orders.filter(o=>o.phone===trackPhone).map(o=><div key={o.id}>
    {orderCard(o,"customer")}
    <p style={{textAlign:"center"}}>{["Order Placed","Accepted","Packing","Out for Delivery","Delivered"].map(s=>
     <span key={s} style={{opacity:o.status===s?1:.35,fontWeight:o.status===s?"bold":"normal"}}>{o.status===s?"🟢":"⚪"} {s}<br/></span>)}</p>
   </div>)}
  </div>}

  {view==="admin"&&<div>
   <h3>Admin Panel</h3>
   <p>Sellers: {sellers.length}<br/>Delivery Boys: {dboys.length}<br/>Orders: {orders.length}<br/>
   Total Commission (10%): ₹{Math.round(orders.reduce((s,o)=>s+o.productTotal,0)*.1)}</p>
   {orders.map(o=><div key={o.id}>{orderCard(o,"admin")}
    <select style={inp} value={o.status} onChange={e=>updOrder(o.id,{status:e.target.value})}>
     <option>Order Placed</option><option>Accepted</option><option>Packing</option>
     <option>Assigned to Delivery Boy</option><option>Out for Delivery</option><option>Delivered</option><option>Cancelled</option>
    </select>
   </div>)}
  </div>}
 </div>
}
