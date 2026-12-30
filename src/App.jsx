import { useState, useEffect, useRef } from "react";
const UPI="9008193764@ybl";
const CATS=["All","Kirana","Grocery","Cloth","Hotel","Medical","Other"];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
function dist(a,b,c,d){if(!a||!c)return 1;const R=6371,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180;const h=Math.sin(x/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)**2;return R*2*Math.asin(Math.sqrt(h))}
function lineCalc(p,q){let gross=p.price*q,disc=0;if(p.offer==="bogo")disc=Math.floor(q/2)*p.price;if(p.offer==="10")disc=Math.round(gross*.1);if(p.offer==="20")disc=Math.round(gross*.2);return{gross,disc,net:gross-disc}}
function printBill(o){
 const w=window.open("","_blank");
 const rows=o.items.map(i=>`<tr><td>${i.name} ${i.qtyText||""} x${i.qty}</td><td align="right">₹${i.gross}</td></tr>${i.disc?`<tr><td>Offer Discount</td><td align="right">-₹${i.disc}</td></tr>`:""}`).join("");
 w.document.write(`<html><head><title>Invoice</title><style>@page{size:58mm auto;margin:2mm}body{font-family:monospace;width:54mm;font-size:12px}table{width:100%}h3,p{text-align:center;margin:3px}</style></head><body>
 <h3>${o.shop}</h3><p>ASKME4U Invoice</p><p>Order: ${o.id}<br>${o.date}</p><hr>
 <table>${rows}</table><hr>
 <table><tr><td>Product Total</td><td align="right">₹${o.productTotal}</td></tr>
 <tr><td>Delivery</td><td align="right">₹${o.delivery}</td></tr>
 <tr><td><b>TOTAL</b></td><td align="right"><b>₹${o.total}</b></td></tr></table><hr>
 <p style="text-align:left">Customer: ${o.customer}<br>Phone: ${o.phone}<br>Address: ${o.address}<br>Status: ${o.status}</p>
 <p>Thank You!</p><script>window.print()</script></body></html>`);
 w.document.close();
}
export default function App(){
 const [view,setView]=useState("home");
 const [cat,setCat]=useState("All");
 const [sellers,setSellers]=useState(()=>load("ask_sellers",[
  {id:1,shop:"Fresh Kirana Store",phone:"9000000001",pass:"1234",category:"Kirana",lat:0,lng:0},
  {id:2,shop:"Trendy Dress Point",phone:"9000000002",pass:"1234",category:"Cloth",lat:0,lng:0}]));
 const [products,setProducts]=useState(()=>load("ask_products",[
  {id:1,sellerId:1,shop:"Fresh Kirana Store",name:"Rice",qtyText:"5kg",price:299,category:"Kirana",offer:"none",img:"",barcode:""},
  {id:2,sellerId:2,shop:"Trendy Dress Point",name:"T-Shirt",qtyText:"L Size",price:499,category:"Cloth",offer:"bogo",img:"",barcode:""}]));
 const [orders,setOrders]=useState(()=>load("ask_orders",[]));
 const [catalog,setCatalog]=useState(()=>load("ask_catalog",[]));
 const [cart,setCart]=useState({});
 const [seller,setSeller]=useState(null);
 const [sf,setSf]=useState({shop:"",phone:"",pass:"",category:"Kirana",lat:0,lng:0});
 const [pf,setPf]=useState({name:"",qtyText:"",price:"",category:"Kirana",offer:"none",img:"",barcode:""});
 const [cf,setCf]=useState({name:"",phone:"",address:"",lat:0,lng:0});
 const [trackPhone,setTrackPhone]=useState("");
 const [lastOrder,setLastOrder]=useState(null);
 const [scanMsg,setScanMsg]=useState("");
 const videoRef=useRef(null);
 useEffect(()=>save("ask_sellers",sellers),[sellers]);
 useEffect(()=>save("ask_products",products),[products]);
 useEffect(()=>save("ask_orders",orders),[orders]);
 useEffect(()=>save("ask_catalog",catalog),[catalog]);
 const gps=(fn)=>navigator.geolocation.getCurrentPosition(p=>fn(p.coords.latitude,p.coords.longitude),()=>alert("GPS Allow madi"));
 const cartItems=Object.entries(cart).map(([id,qty])=>{const p=products.find(x=>x.id==id);return p?{...p,qty,...lineCalc(p,qty)}:null}).filter(Boolean);
 const gross=cartItems.reduce((s,i)=>s+i.gross,0);
 const discount=cartItems.reduce((s,i)=>s+i.disc,0);
 const productTotal=gross-discount;
 const firstSeller=sellers.find(s=>s.id===cartItems[0]?.sellerId);
 const km=cf.lat&&firstSeller?dist(cf.lat,cf.lng,firstSeller.lat,firstSeller.lng):1;
 const delivery=cartItems.length?(productTotal>=499?0:km<=2?20:km<=5?40:60):0;
 const total=productTotal+delivery;
 function signup(){
  if(!sf.shop||sf.phone.length<10||!sf.pass)return alert("Shop, 10 digit phone, password hakki");
  if(sellers.find(s=>s.phone===sf.phone))return alert("Ee number already ide, Login madi");
  const s={...sf,id:Date.now()};setSellers([...sellers,s]);setSeller(s);setPf({...pf,category:sf.category});alert("Seller account ready!");
 }
 function login(){
  const s=sellers.find(x=>x.phone===sf.phone&&x.pass===sf.pass);
  if(!s)return alert("Phone athava password tappu");setSeller(s);setPf({...pf,category:s.category});
 }
 async function lookupBarcode(code){
  setScanMsg("Barcode: "+code+" hudkuta ide...");
  const local=catalog.find(c=>c.barcode===code);
  if(local){setPf({...pf,...local,price:""});setScanMsg("✅ Namma catalog alli siktu! Kevala price hakki");return}
  try{
   const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json`);
   const j=await r.json();
   if(j.status===1&&j.product){
    const p=j.product;
    setPf({...pf,barcode:code,name:(p.brands?p.brands+" ":"")+(p.product_name||""),qtyText:p.quantity||"",img:p.image_front_url||"",price:""});
    setScanMsg("✅ Product siktu! Kevala price hakki");
   }else{setPf({...pf,barcode:code});setScanMsg("Product siglilla. Modala sala hesaru, quantity, photo hakki. Next sala automatic barutte")}
  }catch{setPf({...pf,barcode:code});setScanMsg("Internet illa. Manual aagi hakki")}
 }
 async function scan(){
  if(!("BarcodeDetector" in window)){const code=prompt("Camera scan support illa. Barcode number type madi");if(code)lookupBarcode(code.trim());return}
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
 function addProduct(){
  if(!pf.name||!pf.price)return alert("Product hesaru mattu price hakki");
  const p={...pf,id:Date.now(),price:Number(pf.price),sellerId:seller.id,shop:seller.shop};
  setProducts([p,...products]);
  if(pf.barcode&&!catalog.find(c=>c.barcode===pf.barcode))
   setCatalog([...catalog,{barcode:pf.barcode,name:pf.name,qtyText:pf.qtyText,category:pf.category,img:pf.img,offer:"none"}]);
  setPf({name:"",qtyText:"",price:"",category:seller.category,offer:"none",img:"",barcode:""});setScanMsg("");
  alert("Product add aaytu!");
 }
 function placeOrder(){
  if(!cf.name||cf.phone.length<10||!cf.address)return alert("Name, 10 digit phone, address full hakki");
  const o={id:"ORD"+Date.now().toString().slice(-6),date:new Date().toLocaleString(),shop:cartItems[0].shop,sellerId:cartItems[0].sellerId,
   customer:cf.name,phone:cf.phone,address:cf.address,items:cartItems,gross,discount,productTotal,delivery,total,status:"Order Placed"};
  setOrders([o,...orders]);setLastOrder(o);setCart({});setView("success");
 }
 const btn={padding:"10px 14px",margin:4,borderRadius:20,border:"1px solid #ddd",background:"#fff",fontWeight:"bold"};
 const inp={display:"block",width:"92%",padding:12,margin:"8px auto",borderRadius:10,border:"1px solid #ccc"};
 return <div style={{fontFamily:"sans-serif",maxWidth:600,margin:"auto",padding:12,paddingBottom:90}}>
  <h2 style={{textAlign:"center"}}>🛒 ASKME4U</h2>
  <div style={{textAlign:"center"}}>
   <button style={btn} onClick={()=>setView("home")}>Home</button>
   <button style={btn} onClick={()=>setView("seller")}>Seller</button>
   <button style={btn} onClick={()=>setView("track")}>Track</button>
   <button style={btn} onClick={()=>setView("admin")}>Admin</button>
   <button style={btn} onClick={()=>setView("cart")}>Cart ({cartItems.reduce((s,i)=>s+i.qty,0)})</button>
  </div>

  {view==="home"&&<div>
   <div style={{overflowX:"auto",whiteSpace:"nowrap",padding:8}}>
    {CATS.map(c=><button key={c} style={{...btn,background:cat===c?"#ff7a00":"#fff",color:cat===c?"#fff":"#000"}} onClick={()=>setCat(c)}>{c}</button>)}
   </div>
   {products.filter(p=>cat==="All"||p.category===cat).map(p=><div key={p.id} style={{border:"1px solid #eee",borderRadius:14,padding:12,margin:10}}>
    {p.img&&<img src={p.img} style={{width:"100%",height:180,objectFit:"contain"}}/>}
    <h3>{p.name} {p.qtyText}</h3><p>{p.shop} • {p.category}</p>
    {p.offer==="bogo"&&<p style={{color:"green",fontWeight:"bold"}}>🎁 Buy 1 Get 1 Free</p>}
    {(p.offer==="10"||p.offer==="20")&&<p style={{color:"green",fontWeight:"bold"}}>🎁 {p.offer}% Off</p>}
    <b>₹{p.price}</b><br/>
    <button style={{...btn,background:"#ff7a00",color:"#fff"}} onClick={()=>setCart({...cart,[p.id]:(cart[p.id]||0)+1})}>Add to Cart</button>
   </div>)}
  </div>}

  {view==="cart"&&<div>
   <h3>Cart Bill</h3>
   {cartItems.map(i=><div key={i.id} style={{borderBottom:"1px solid #eee",padding:10}}>
    <b>{i.name} {i.qtyText}</b> x{i.qty} = ₹{i.gross}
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
   <a href={`upi://pay?pa=${UPI}&pn=ASKME4U&am=${total}&cu=INR`}><button style={{...btn,background:"#673ab7",color:"#fff"}}>UPI Pay ₹{total}</button></a>
   <button style={{...btn,background:"green",color:"#fff"}} onClick={placeOrder}>Payment Done ✅ Order Confirm</button>
  </div>}

  {view==="success"&&lastOrder&&<div style={{textAlign:"center"}}>
   <h3>🎉 Order Confirmation</h3><p>Order ID: {lastOrder.id}<br/>Total: ₹{lastOrder.total}<br/>Status: {lastOrder.status}</p>
   <button style={{...btn,background:"#000",color:"#fff"}} onClick={()=>printBill(lastOrder)}>🧾 Invoice Print / PDF</button>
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
    <h4>Product Add</h4>
    <video ref={videoRef} style={{width:"100%",borderRadius:12}} playsInline muted></video>
    <button style={{...btn,background:"#000",color:"#fff",width:"95%"}} onClick={scan}>📷 Barcode Scan Madi</button>
    <p>{scanMsg}</p>
    {pf.img&&<img src={pf.img} style={{width:140,height:140,objectFit:"contain"}}/>}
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
    <h4>Nimma Orders</h4>
    {orders.filter(o=>o.sellerId===seller.id).map(o=><div key={o.id} style={{border:"1px solid #eee",padding:10,margin:8,borderRadius:12}}>
     <b>{o.id}</b> ₹{o.total} - {o.status}<br/>{o.customer} {o.phone}<br/>{o.address}<br/>
     <button style={btn} onClick={()=>printBill(o)}>🖨️ Thermal Bill Print</button>
    </div>)}
   </div>}
  </div>}

  {view==="track"&&<div>
   <h3>Order Tracking</h3>
   <input style={inp} placeholder="Nimma phone number" onChange={e=>setTrackPhone(e.target.value)}/>
   {orders.filter(o=>o.phone===trackPhone).map(o=><div key={o.id} style={{border:"1px solid #eee",padding:12,margin:10,borderRadius:12}}>
    <b>{o.id}</b><br/>{o.shop}<br/>Total ₹{o.total}<br/>Status: <b>{o.status}</b><br/>
    <button style={btn} onClick={()=>printBill(o)}>🧾 Invoice Print</button>
   </div>)}
  </div>}

  {view==="admin"&&<div>
   <h3>Admin Panel</h3>
   <p>Sellers: {sellers.length}<br/>Orders: {orders.length}<br/>
   Total Commission (10%): ₹{Math.round(orders.reduce((s,o)=>s+o.productTotal,0)*.1)}</p>
   {orders.map(o=><div key={o.id} style={{border:"1px solid #eee",padding:12,margin:10,borderRadius:12}}>
    <b>{o.id}</b> {o.shop}<br/>{o.customer} {o.phone}<br/>
    Product ₹{o.productTotal} + Delivery ₹{o.delivery} = <b>₹{o.total}</b><br/>
    Commission: ₹{Math.round(o.productTotal*.1)}<br/>
    <select style={inp} value={o.status} onChange={e=>setOrders(orders.map(x=>x.id===o.id?{...x,status:e.target.value}:x))}>
     <option>Order Placed</option><option>Preparing</option><option>Out for Delivery</option><option>Delivered</option><option>Cancelled</option>
    </select>
    <button style={btn} onClick={()=>printBill(o)}>🖨️ Bill Print</button>
   </div>)}
  </div>}
 </div>
}
