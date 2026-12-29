import { useState, useEffect } from "react";

const UPI = "9008193764@ybl";
const defaultProducts = [
  { id:1, name:"Chicken Biryani", shop:"Adda Biryani Hotel", price:149, img:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800", desc:"Hot & tasty chicken biryani" },
  { id:2, name:"Veg Biryani", shop:"Adda Biryani Hotel", price:99, img:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800", desc:"Fresh veg biryani" },
  { id:3, name:"Rice 5kg", shop:"Fresh Kirana Store", price:299, img:"https://images.unsplash.com/photo-1542838132-92c53300491e?w=800", desc:"Daily use rice" },
  { id:4, name:"T-Shirt", shop:"Trendy Dress Point", price:399, img:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800", desc:"Cotton t-shirt" },
];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};

export default function App(){
  const [view,setView]=useState("home");
  const [products,setProducts]=useState(()=>load("ask_products",defaultProducts));
  const [orders,setOrders]=useState(()=>load("ask_orders",[]));
  const [commission,setCommission]=useState(()=>load("ask_commission",10));
  const [cart,setCart]=useState({});
  const [selected,setSelected]=useState(null);
  const [form,setForm]=useState({name:"",phone:"",address:""});
  const [trackPhone,setTrackPhone]=useState("");
  const [lastOrder,setLastOrder]=useState(null);
  const [pin,setPin]=useState("");

  useEffect(()=>localStorage.setItem("ask_products",JSON.stringify(products)),[products]);
  useEffect(()=>localStorage.setItem("ask_orders",JSON.stringify(orders)),[orders]);
  useEffect(()=>localStorage.setItem("ask_commission",JSON.stringify(commission)),[commission]);

  const cartItems=products.filter(p=>cart[p.id]).map(p=>({...p,qty:cart[p.id]}));
  const subtotal=cartItems.reduce((s,p)=>s+p.price*p.qty,0);
  const delivery=subtotal===0?0:(subtotal>=499?0:40);
  const total=subtotal+delivery;
  const add=(id,q=1)=>setCart(c=>({...c,[id]:Math.max(0,(c[id]||0)+q)}));
  const upiLink=`upi://pay?pa=${UPI}&pn=ASKME4U&am=${total}&cu=INR`;
  const qr=`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(upiLink)}`;

  function placeOrder(){
    if(!form.name||form.phone.length<10||!form.address)return alert("Name, phone, address full hakki");
    const order={id:Date.now(),...form,items:cartItems,subtotal,delivery,total,commission,commissionAmt:Math.round(subtotal*commission/100),status:"Order Placed",date:new Date().toLocaleString()};
    setOrders([order,...orders]);setLastOrder(order);setCart({});setView("success");
  }
  function editProduct(p){
    const name=prompt("Product name",p.name); if(!name)return;
    const price=prompt("Price",p.price); if(!price)return;
    setProducts(products.map(x=>x.id===p.id?{...x,name,price:Number(price)}:x));
  }
  function addProduct(){
    const name=prompt("Product name"); if(!name)return;
    const price=prompt("Price"); const shop=prompt("Shop name","My Shop");
    setProducts([{id:Date.now(),name,price:Number(price),shop,img:defaultProducts[0].img,desc:""},...products]);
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
        <button style={{...btn,background:"#00a651"}} onClick={()=>{setPin(prompt("Seller PIN"));setView("seller")}}>Seller</button>
        <button style={{...btn,background:"#111"}} onClick={()=>{setPin(prompt("Admin PIN"));setView("admin")}}>Admin</button>
      </div>
    </header>

    {view==="home"&&<>
      <section className="hero"><div className="heroText">
        <h1>ASK<span>ME</span><b>4U</b></h1><h2>Keliddu Ella Sigatte</h2>
        <h3>Swalpa Kelasa, <span>Ellarigu Anukula</span></h3>
        <p>Nimma oorina shops, hotels matthu services okkade.</p>
        <a className="orderBtn" href="#products">Order Madi →</a>
      </div><div className="heroImg"><img src={defaultProducts[0].img}/></div></section>

      <section className="section" id="products">
        <div className="secHead"><h2>Products</h2></div>
        <div className="shopGrid">{products.map(p=>
          <div className="shop" key={p.id} onClick={()=>{setSelected(p);setView("detail")}}>
            <img src={p.img}/><div className="shopBody">
              <h3>{p.name}</h3><p>{p.shop}</p>
              <div className="shopBottom"><b>₹{p.price}</b><button style={btn}>View →</button></div>
            </div>
          </div>)}
        </div>
      </section>
    </>}

    {view==="detail"&&selected&&<section className="section">
      <button style={btn} onClick={()=>setView("home")}>← Back</button>
      <div style={{...card,marginTop:16}}>
        <img src={selected.img} style={{width:"100%",height:320,objectFit:"cover",borderRadius:16}}/>
        <h1 style={{marginTop:14}}>{selected.name}</h1><p>{selected.shop}</p><p>{selected.desc}</p>
        <h2 style={{color:"#00a651",margin:"12px 0"}}>₹{selected.price}</h2>
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <button style={btn} onClick={()=>add(selected.id,-1)}>-</button>
          <b>{cart[selected.id]||0}</b>
          <button style={btn} onClick={()=>add(selected.id,1)}>+</button>
          <button style={{...btn,background:"#00a651"}} onClick={()=>{if(!cart[selected.id])add(selected.id,1);setView("cart")}}>Add to Cart</button>
        </div>
      </div>
    </section>}

    {view==="cart"&&<section className="section"><h2>Cart</h2><br/>
      {cartItems.length===0?<p>Cart empty ide</p>:cartItems.map(p=><div style={card} key={p.id}>
        <b>{p.name}</b> - ₹{p.price} x {p.qty} = ₹{p.price*p.qty}
        <div style={{marginTop:10,display:"flex",gap:10}}>
          <button style={btn} onClick={()=>add(p.id,-1)}>-</button>
          <button style={btn} onClick={()=>add(p.id,1)}>+</button>
        </div></div>)}
      <div style={card}><p>Subtotal: ₹{subtotal}</p><p>Delivery: ₹{delivery} {delivery===0&&subtotal>0?"(FREE)":""}</p><h3>Total: ₹{total}</h3></div>
      {subtotal>0&&<button style={btn} onClick={()=>setView("checkout")}>Checkout →</button>}
    </section>}

    {view==="checkout"&&<section className="section"><h2>Checkout</h2>
      <input style={input} placeholder="Nimma hesaru" onChange={e=>setForm({...form,name:e.target.value})}/>
      <input style={input} placeholder="Phone number" onChange={e=>setForm({...form,phone:e.target.value})}/>
      <textarea style={input} placeholder="Full address" onChange={e=>setForm({...form,address:e.target.value})}/>
      <div style={{...card,textAlign:"center"}}>
        <h3>Pay ₹{total}</h3><p>UPI: {UPI}</p>
        <img src={qr} style={{width:240,height:240}}/>
        <br/><a style={{...btn,display:"inline-block"}} href={upiLink}>UPI App Alli Pay Madi</a>
      </div>
      <button style={{...btn,background:"#00a651",width:"100%"}} onClick={placeOrder}>Payment Done ✅ Order Confirm</button>
    </section>}

    {view==="success"&&lastOrder&&<section className="section" style={{textAlign:"center"}}>
      <h1>✅ Order Confirmation</h1><p>Order ID: {lastOrder.id}</p>
      <p>Total: ₹{lastOrder.total}</p><p>Status: {lastOrder.status}</p>
      <br/><button style={btn} onClick={()=>setView("home")}>Home</button>
    </section>}

    {view==="track"&&<section className="section"><h2>Order Tracking</h2>
      <input style={input} placeholder="Nimma phone number hakki" onChange={e=>setTrackPhone(e.target.value)}/>
      {orders.filter(o=>trackPhone.length>=10&&o.phone===trackPhone).map(o=><div style={card} key={o.id}>
        <b>Order {o.id}</b><p>{o.date}</p><p>Status: <b style={{color:"#ff6a00"}}>{o.status}</b></p><p>Total ₹{o.total}</p>
        {o.items.map(i=><p key={i.id}>{i.name} x {i.qty}</p>)}
      </div>)}
    </section>}

    {view==="seller"&&(pin==="1111"?<section className="section"><h2>Seller Panel</h2><br/>
      <button style={btn} onClick={addProduct}>+ Product Add</button><br/><br/>
      {products.map(p=><div style={card} key={p.id}><b>{p.name}</b> ₹{p.price} ({p.shop})
        <div style={{display:"flex",gap:10,marginTop:10}}>
          <button style={btn} onClick={()=>editProduct(p)}>Edit</button>
          <button style={{...btn,background:"red"}} onClick={()=>confirm("Delete madla?")&&setProducts(products.filter(x=>x.id!==p.id))}>Delete</button>
        </div></div>)}
      <h3>Orders</h3>{orders.map(o=><div style={card} key={o.id}>{o.name} {o.phone} - ₹{o.total} - {o.status}</div>)}
    </section>:<section className="section">Wrong Seller PIN</section>)}

    {view==="admin"&&(pin==="1234"?<section className="section"><h2>Admin Panel</h2>
      <label>Commission %</label>
      <input style={input} type="number" value={commission} onChange={e=>setCommission(Number(e.target.value))}/>
      <h3>Total Commission: ₹{orders.reduce((s,o)=>s+(o.commissionAmt||0),0)}</h3><br/>
      {orders.map(o=><div style={card} key={o.id}>
        <b>{o.name}</b> {o.phone}<p>{o.address}</p>
        <p>Total ₹{o.total} | Commission {o.commission}% = ₹{o.commissionAmt}</p>
        {o.items.map(i=><p key={i.id}>{i.name} x {i.qty}</p>)}
        <select style={input} value={o.status} onChange={e=>setOrders(orders.map(x=>x.id===o.id?{...x,status:e.target.value}:x))}>
          <option>Order Placed</option><option>Preparing</option><option>Out for Delivery</option><option>Delivered</option><option>Cancelled</option>
        </select>
      </div>)}
    </section>:<section className="section">Wrong Admin PIN</section>)}

    <footer><h2>ASKME4U</h2><p>Keliddu Ella Sigatte</p></footer>
  </div>;
}
