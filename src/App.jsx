import { useState, useEffect } from "react";
const UPI="9008193764@ybl";
const defaultSellers=[
 {id:1,shop:"Adda Biryani Hotel",phone:"1111111111",pass:"1111",lat:16.4833,lng:74.7833},
 {id:2,shop:"Fresh Kirana Store",phone:"2222222222",pass:"2222",lat:16.4850,lng:74.7850},
 {id:3,shop:"Trendy Dress Point",phone:"3333333333",pass:"3333",lat:16.4810,lng:74.7800},
];
const defaultProducts=[
 {id:1,sellerId:1,name:"Chicken Biryani",shop:"Adda Biryani Hotel",price:149,img:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800",desc:"Hot & tasty"},
 {id:2,sellerId:1,name:"Veg Biryani",shop:"Adda Biryani Hotel",price:99,img:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800",desc:"Fresh veg"},
 {id:3,sellerId:2,name:"Rice 5kg",shop:"Fresh Kirana Store",price:299,img:"https://images.unsplash.com/photo-1542838132-92c53300491e?w=800",desc:"Daily use"},
 {id:4,sellerId:3,name:"T-Shirt",shop:"Trendy Dress Point",price:399,img:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",desc:"Cotton"},
];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
function distanceKm(a,b,c,d){const R=6371,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180;const h=Math.sin(x/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)**2;return R*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));}
function deliveryCharge(subtotal,km){const k=Math.ceil(km);return subtotal>=499?Math.max(0,(k-2)*10):Math.max(20,k*10);}

export default function App(){
 const [view,setView]=useState("home");
 const [sellers,setSellers]=useState(()=>load("ask_sellers2",defaultSellers));
 const [products,setProducts]=useState(()=>load("ask_products2",defaultProducts));
 const [orders,setOrders]=useState(()=>load("ask_orders",[]));
 const [commission,setCommission]=useState(()=>load("ask_commission",10));
 const [seller,setSeller]=useState(()=>load("ask_seller_login",null));
 const [cart,setCart]=useState({});const [selected,setSelected]=useState(null);
 const [form,setForm]=useState({name:"",phone:"",address:""});
 const [gps,setGps]=useState(null);const [manualKm,setManualKm]=useState(2);
 const [trackPhone,setTrackPhone]=useState("");const [lastOrder,setLastOrder]=useState(null);
 const [auth,setAuth]=useState({shop:"",phone:"",pass:"",lat:null,lng:null});
 const [pin,setPin]=useState("");

 useEffect(()=>localStorage.setItem("ask_sellers2",JSON.stringify(sellers)),[sellers]);
 useEffect(()=>localStorage.setItem("ask_products2",JSON.stringify(products)),[products]);
 useEffect(()=>localStorage.setItem("ask_orders",JSON.stringify(orders)),[orders]);
 useEffect(()=>localStorage.setItem("ask_commission",JSON.stringify(commission)),[commission]);
 useEffect(()=>localStorage.setItem("ask_seller_login",JSON.stringify(seller)),[seller]);

 const cartItems=products.filter(p=>cart[p.id]).map(p=>({...p,qty:cart[p.id]}));
 const subtotal=cartItems.reduce((s,p)=>s+p.price*p.qty,0);
 const shopsInCart=[...new Set(cartItems.map(p=>p.sellerId))].map(id=>{
   const items=cartItems.filter(p=>p.sellerId===id);
   const shopSubtotal=items.reduce((s,p)=>s+p.price*p.qty,0);
   const s=sellers.find(x=>x.id===id);
   const km=gps&&s&&s.lat?distanceKm(s.lat,s.lng,gps.lat,gps.lng):Number(manualKm);
   return {seller:s,items,shopSubtotal,km,charge:deliveryCharge(shopSubtotal,km)};
 });
 const delivery=shopsInCart.reduce((s,x)=>s+x.charge,0);
 const total=subtotal+delivery;
 const add=(id,q=1)=>setCart(c=>({...c,[id]:Math.max(0,(c[id]||0)+q)}));
 const upiLink=`upi://pay?pa=${UPI}&pn=ASKME4U&am=${total}&cu=INR`;
 const qr=`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiLink)}`;

 function getGPS(setter){navigator.geolocation.getCurrentPosition(
   p=>setter({lat:p.coords.latitude,lng:p.coords.longitude}),
   ()=>alert("GPS permission kodu, illandre manual distance select madi"));}
 function placeOrder(){
   if(!form.name||form.phone.length<10||!form.address)return alert("Name, phone, address full hakki");
   const order={id:Date.now(),...form,gps,items:cartItems,shops:shopsInCart.map(x=>({shop:x.seller?.shop,km:x.km.toFixed(1),charge:x.charge,subtotal:x.shopSubtotal})),subtotal,delivery,total,commission,commissionAmt:Math.round(subtotal*commission/100),status:"Order Placed",date:new Date().toLocaleString()};
   setOrders([order,...orders]);setLastOrder(order);setCart({});setView("success");
 }
 function signup(){
   if(!auth.shop||auth.phone.length<10||!auth.pass)return alert("Shop, phone, password hakki");
   if(sellers.find(s=>s.phone===auth.phone))return alert("Ee phone already ide, login madi");
   const s={id:Date.now(),...auth};setSellers([...sellers,s]);setSeller(s);alert("Seller account ready ✅");
 }
 function login(){
   const s=sellers.find(x=>x.phone===auth.phone&&x.pass===auth.pass);
   if(!s)return alert("Phone / password tappu");setSeller(s);
 }
 function addProduct(){
   const name=prompt("Product name");if(!name)return;
   const price=prompt("Price");const img=prompt("Photo link (empty bidbahudu)","https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800");
   setProducts([{id:Date.now(),sellerId:seller.id,name,shop:seller.shop,price:Number(price),img,desc:""},...products]);
 }
 function editProduct(p){
   const name=prompt("Product name",p.name);if(!name)return;
   const price=prompt("Price",p.price);
   setProducts(products.map(x=>x.id===p.id?{...x,name,price:Number(price)}:x));
 }

 const btn={background:"#ff6a00",color:"#fff",border:0,padding:"12px 18px",borderRadius:10,fontWeight:800,cursor:"pointer"};
 const input={width:"100%",padding:13,margin:"8px 0",border:"1px solid #ddd",borderRadius:10,fontSize:16};
 const card={background:"#fff",borderRadius:16,padding:16,boxShadow:"0 8px 24px #0001",marginBottom:14};

 return <div className="app">
  <header className="header">
   <div className="logo" onClick={()=>setView("home")}>ASK<span>ME</span><b>4U</b></div>
   <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
    <button style={btn} onClick={()=>setView("cart")}>Cart ({cartItems.reduce((s,p)=>s+p.qty,0)})</button>
    <button style={{...btn,background:"#102a6b"}} onClick={()=>setView("track")}>Track</button>
    <button style={{...btn,background:"#00a651"}} onClick={()=>setView("seller")}>Seller</button>
    <button style={{...btn,background:"#111"}} onClick={()=>{setPin(prompt("Admin PIN"));setView("admin")}}>Admin</button>
   </div>
  </header>

  {view==="home"&&<>
   <section className="hero"><div className="heroText">
    <h1>ASK<span>ME</span><b>4U</b></h1><h2>Keliddu Ella Sigatte</h2>
    <h3>Swalpa Kelasa, <span>Ellarigu Anukula</span></h3>
    <p>Ella shop inda ondhe order alli order madi.</p>
    <a className="orderBtn" href="#products">Order Madi →</a>
   </div><div className="heroImg"><img src={defaultProducts[0].img}/></div></section>
   <section className="section" id="products"><div className="secHead"><h2>Products</h2></div>
    <div className="shopGrid">{products.map(p=>
     <div className="shop" key={p.id} onClick={()=>{setSelected(p);setView("detail")}}>
      <img src={p.img}/><div className="shopBody"><h3>{p.name}</h3><p>{p.shop}</p>
      <div className="shopBottom"><b>₹{p.price}</b><button style={btn}>View →</button></div></div>
     </div>)}
    </div></section>
  </>}

  {view==="detail"&&selected&&<section className="section">
   <button style={btn} onClick={()=>setView("home")}>← Back</button>
   <div style={{...card,marginTop:16}}>
    <img src={selected.img} style={{width:"100%",height:320,objectFit:"cover",borderRadius:16}}/>
    <h1 style={{marginTop:14}}>{selected.name}</h1><p>{selected.shop}</p><p>{selected.desc}</p>
    <h2 style={{color:"#00a651",margin:"12px 0"}}>₹{selected.price}</h2>
    <div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}>
     <button style={btn} onClick={()=>add(selected.id,-1)}>-</button><b>{cart[selected.id]||0}</b>
     <button style={btn} onClick={()=>add(selected.id,1)}>+</button>
     <button style={{...btn,background:"#00a651"}} onClick={()=>{if(!cart[selected.id])add(selected.id,1);setView("home")}}>Add to Cart + Innu Shop Madi</button>
     <button style={btn} onClick={()=>{if(!cart[selected.id])add(selected.id,1);setView("cart")}}>Cart Nodi</button>
    </div></div>
  </section>}

  {view==="cart"&&<section className="section"><h2>Cart</h2><br/>
   {cartItems.length===0?<p>Cart empty ide</p>:cartItems.map(p=><div style={card} key={p.id}>
    <b>{p.name}</b> ({p.shop}) ₹{p.price} x {p.qty} = ₹{p.price*p.qty}
    <div style={{marginTop:10,display:"flex",gap:10}}>
     <button style={btn} onClick={()=>add(p.id,-1)}>-</button>
     <button style={btn} onClick={()=>add(p.id,1)}>+</button></div></div>)}
   <div style={card}><p>Subtotal: ₹{subtotal}</p><p>Delivery checkout alli distance mele calculate aagutte</p></div>
   {subtotal>0&&<button style={btn} onClick={()=>setView("checkout")}>Checkout →</button>}
  </section>}

  {view==="checkout"&&<section className="section"><h2>Checkout</h2>
   <input style={input} placeholder="Nimma hesaru" onChange={e=>setForm({...form,name:e.target.value})}/>
   <input style={input} placeholder="Phone number" onChange={e=>setForm({...form,phone:e.target.value})}/>
   <textarea style={input} placeholder="Manual full address" onChange={e=>setForm({...form,address:e.target.value})}/>
   <button style={{...btn,background:"#102a6b",width:"100%"}} onClick={()=>getGPS(setGps)}>📍 GPS Location Use Madi</button>
   {gps?<p style={{color:"green",margin:10}}>✅ GPS sikkitu, distance automatic calculate aagide</p>:
   <><p style={{marginTop:12}}>GPS illa andre distance select madi:</p>
   <select style={input} value={manualKm} onChange={e=>setManualKm(e.target.value)}>
    <option value="2">2 km varege</option><option value="3">3 km</option>
    <option value="4">4 km</option><option value="5">5 km</option><option value="6">6 km</option>
   </select></>}
   <div style={card}>
    {shopsInCart.map((x,i)=><p key={i}>{x.seller?.shop}: {x.km.toFixed(1)} km, order ₹{x.shopSubtotal}, delivery <b>₹{x.charge}</b></p>)}
    <hr style={{margin:"10px 0"}}/>
    <p>Subtotal: ₹{subtotal}</p><p>Total Delivery: ₹{delivery}</p><h3>Total: ₹{total}</h3>
   </div>
   <div style={{...card,textAlign:"center"}}><h3>Pay ₹{total}</h3><p>UPI: {UPI}</p>
    <img src={qr} style={{width:240,height:240}}/><br/>
    <a style={{...btn,display:"inline-block"}} href={upiLink}>UPI App Alli Pay Madi</a></div>
   <button style={{...btn,background:"#00a651",width:"100%"}} onClick={placeOrder}>Payment Done ✅ Order Confirm</button>
  </section>}

  {view==="success"&&lastOrder&&<section className="section" style={{textAlign:"center"}}>
   <h1>✅ Order Confirmation</h1><p>Order ID: {lastOrder.id}</p>
   <p>Delivery: ₹{lastOrder.delivery} | Total: ₹{lastOrder.total}</p><p>Status: {lastOrder.status}</p>
   <br/><button style={btn} onClick={()=>setView("home")}>Home</button>
  </section>}

  {view==="track"&&<section className="section"><h2>Order Tracking</h2>
   <input style={input} placeholder="Nimma phone number" onChange={e=>setTrackPhone(e.target.value)}/>
   {orders.filter(o=>trackPhone.length>=10&&o.phone===trackPhone).map(o=><div style={card} key={o.id}>
    <b>Order {o.id}</b><p>Status: <b style={{color:"#ff6a00"}}>{o.status}</b></p><p>Total ₹{o.total}</p>
    {o.items.map(i=><p key={i.id}>{i.name} ({i.shop}) x {i.qty}</p>)}</div>)}
  </section>}

  {view==="seller"&&<section className="section">
   {!seller?<><h2>Seller Login / Sign Up</h2>
    <input style={input} placeholder="Shop hesaru (signup ge)" onChange={e=>setAuth({...auth,shop:e.target.value})}/>
    <input style={input} placeholder="Phone number" onChange={e=>setAuth({...auth,phone:e.target.value})}/>
    <input style={input} type="password" placeholder="Password" onChange={e=>setAuth({...auth,pass:e.target.value})}/>
    <button style={{...btn,background:"#102a6b",width:"100%"}} onClick={()=>getGPS(loc=>setAuth(a=>({...a,...loc})))}>📍 Shop GPS Location Hakki</button>
    {auth.lat&&<p style={{color:"green",margin:10}}>✅ Shop location save aagoke ready</p>}
    <div style={{display:"flex",gap:10,marginTop:12}}>
     <button style={{...btn,flex:1}} onClick={login}>Login</button>
     <button style={{...btn,background:"#00a651",flex:1}} onClick={signup}>Sign Up</button>
    </div></>
   :<><h2>{seller.shop}</h2><p>{seller.phone}</p><br/>
    <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
     <button style={btn} onClick={addProduct}>+ Product Add</button>
     <button style={{...btn,background:"#102a6b"}} onClick={()=>getGPS(loc=>{const s={...seller,...loc};setSeller(s);setSellers(sellers.map(x=>x.id===s.id?s:x));alert("Shop location update aytu")})}>📍 Shop Location Update</button>
     <button style={{...btn,background:"red"}} onClick={()=>setSeller(null)}>Logout</button>
    </div><br/>
    <h3>Nanna Products</h3>
    {products.filter(p=>p.sellerId===seller.id).map(p=><div style={card} key={p.id}>
     <b>{p.name}</b> ₹{p.price}
     <div style={{display:"flex",gap:10,marginTop:10}}>
      <button style={btn} onClick={()=>editProduct(p)}>Edit</button>
      <button style={{...btn,background:"red"}} onClick={()=>confirm("Delete madla?")&&setProducts(products.filter(x=>x.id!==p.id))}>Delete</button>
     </div></div>)}
    <h3>Nanna Orders</h3>
    {orders.filter(o=>o.items.some(i=>i.sellerId===seller.id)).map(o=><div style={card} key={o.id}>
     {o.name} {o.phone}<p>{o.address}</p>
     {o.items.filter(i=>i.sellerId===seller.id).map(i=><p key={i.id}>{i.name} x {i.qty}</p>)}
     <p>Status: {o.status}</p></div>)}
   </>}
  </section>}

  {view==="admin"&&(pin==="1234"?<section className="section"><h2>Admin Panel</h2>
   <label>Commission %</label>
   <input style={input} type="number" value={commission} onChange={e=>setCommission(Number(e.target.value))}/>
   <h3>Total Commission: ₹{orders.reduce((s,o)=>s+(o.commissionAmt||0),0)}</h3>
   <h3>Sellers: {sellers.length}</h3>
   {sellers.map(s=><div style={card} key={s.id}>{s.shop} - {s.phone}</div>)}
   <h3>Ella Orders</h3>
   {orders.map(o=><div style={card} key={o.id}>
    <b>{o.name}</b> {o.phone}<p>{o.address}</p>
    <p>Total ₹{o.total} | Delivery ₹{o.delivery} | Commission ₹{o.commissionAmt}</p>
    {o.items.map(i=><p key={i.id}>{i.name} ({i.shop}) x {i.qty}</p>)}
    <select style={input} value={o.status} onChange={e=>setOrders(orders.map(x=>x.id===o.id?{...x,status:e.target.value}:x))}>
     <option>Order Placed</option><option>Preparing</option><option>Out for Delivery</option><option>Delivered</option><option>Cancelled</option>
    </select></div>)}
  </section>:<section className="section">Wrong Admin PIN</section>)}

  <footer><h2>ASKME4U</h2><p>Keliddu Ella Sigatte</p></footer>
 </div>;
}
