import React, { useEffect, useMemo, useState } from 'react';
import { supabase, supabaseConfigured } from './lib/supabase';
import { Search, ShoppingBag, Store, User, LogOut, Plus, Package, ShieldCheck, MapPin, Menu, X } from 'lucide-react';

const categories = ['All','Hotels & Food','Daily Needs','Fashion','Mobile','Bakery','Medicine','Services'];
const money = n => `₹${Number(n || 0).toLocaleString('en-IN')}`;
const demoProducts = [
  {id:'demo1',name:'Chicken Biryani',price:99,category:'Hotels & Food',shop_name:'Adda Biryani Hotel',image_url:'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=900',description:'Fresh and delicious biryani',is_demo:true},
  {id:'demo2',name:'Daily Grocery Pack',price:499,category:'Daily Needs',shop_name:'Fresh Kirana Store',image_url:'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900',description:'Everyday essentials',is_demo:true},
  {id:'demo3',name:'Trendy Dress',price:799,category:'Fashion',shop_name:'Trendy Dress Point',image_url:'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900',description:'Latest fashion collection',is_demo:true}
];

export default function App(){
  const [session,setSession]=useState(null), [profile,setProfile]=useState(null), [shop,setShop]=useState(null);
  const [products,setProducts]=useState(demoProducts), [orders,setOrders]=useState([]);
  const [query,setQuery]=useState(''), [category,setCategory]=useState('All');
  const [view,setView]=useState('home'), [busy,setBusy]=useState(false), [notice,setNotice]=useState('');
  const [cart,setCart]=useState([]), [mobileMenu,setMobileMenu]=useState(false);
  const [authMode,setAuthMode]=useState('signin');
  const [auth,setAuth]=useState({name:'',phone:'',email:'',password:'',shop:'',role:'customer'});
  const [product,setProduct]=useState({name:'',price:'',category:'Daily Needs',description:'',image_url:''});
  const [checkoutForm,setCheckoutForm]=useState({name:'',phone:'',address:'',payment:'COD'});

  useEffect(()=>{
    if(!supabaseConfigured) return;
    supabase.auth.getSession().then(({data})=>setSession(data.session));
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>setSession(s));
    return ()=>subscription.unsubscribe();
  },[]);
  useEffect(()=>{ if(session) loadProfile(); else {setProfile(null);setShop(null);setOrders([]);} },[session]);
  useEffect(()=>{loadProducts();},[]);
  useEffect(()=>{if(session && profile) loadOrders();},[session,profile]);

  async function loadProfile(){
    let {data,error}=await supabase.from('profiles').select('*').eq('id',session.user.id).maybeSingle();
    if(error){setNotice(error.message);return;}
    if(!data){
      const m=session.user.user_metadata||{};
      const ins=await supabase.from('profiles').insert({id:session.user.id,full_name:m.full_name||session.user.email,phone:m.phone||'',role:m.role||'customer'}).select().single();
      if(ins.error){setNotice(ins.error.message);return;}
      data=ins.data;
    }
    setProfile(data);
    setCheckoutForm(f=>({...f,name:data.full_name||'',phone:data.phone||''}));
    if(data.role==='seller') await ensureShop(data);
  }
  async function ensureShop(prof){
    let {data,error}=await supabase.from('shops').select('*').eq('owner_id',session.user.id).maybeSingle();
    if(error){setNotice(error.message);return null;}
    if(!data){
      const m=session.user.user_metadata||{};
      const ins=await supabase.from('shops').insert({name:m.shop_name||prof.full_name||'My Shop',owner_id:session.user.id,is_approved:true,category:'Daily Needs',phone:prof.phone||''}).select().single();
      if(ins.error){setNotice(ins.error.message);return null;}
      data=ins.data;
    }
    setShop(data); return data;
  }
  async function loadProducts(){
    if(!supabaseConfigured) return;
    const {data,error}=await supabase.from('products').select('*, shops(name)').eq('is_active',true).order('created_at',{ascending:false});
    if(!error && data?.length) setProducts(data.map(p=>({...p,shop_name:p.shops?.name||'Local Shop'})));
  }
  async function loadOrders(){
    const {data,error}=await supabase.from('orders').select('*, order_items(*)').order('created_at',{ascending:false});
    if(!error) setOrders(data||[]);
  }
  async function signInOrUp(e){
    e.preventDefault(); setBusy(true); setNotice('');
    try{
      if(authMode==='signup'){
        const {data,error}=await supabase.auth.signUp({email:auth.email,password:auth.password,options:{data:{full_name:auth.name,phone:auth.phone,role:auth.role,shop_name:auth.shop}}});
        if(error) throw error;
        setNotice(data.session?'Account created.':'Account created. Check email, confirm, then sign in.');
        if(data.session) setView('dashboard');
      }else{
        const {error}=await supabase.auth.signInWithPassword({email:auth.email,password:auth.password});
        if(error) throw error;
        setView('dashboard');
      }
    }catch(err){setNotice(err.message||'Something went wrong');}
    finally{setBusy(false);}
  }
  async function signOut(){await supabase.auth.signOut();setView('home');setNotice('Signed out.');}
  function addToCart(p){if(p.is_demo){setNotice('Demo product. Real product add madidamele order madbahudu.');return;}setCart(c=>[...c,p]);setNotice(`${p.name} added to cart.`);}
  async function checkout(e){
    e.preventDefault();
    if(!session){setView('auth');return;}
    if(!cart.length) return;
    setBusy(true);
    try{
      const total=cart.reduce((s,p)=>s+Number(p.price),0);
      const {data:ord,error}=await supabase.from('orders').insert({buyer_id:session.user.id,total_amount:total,customer_name:checkoutForm.name,phone:checkoutForm.phone,delivery_address:checkoutForm.address,payment_method:checkoutForm.payment,payment_status:'pending',status:'placed'}).select().single();
      if(error) throw error;
      const items=cart.map(p=>({order_id:ord.id,product_id:p.id,product_name:p.name,unit_price:p.price,quantity:1,seller_id:p.seller_id,shop_id:p.shop_id}));
      const {error:itemError}=await supabase.from('order_items').insert(items);
      if(itemError) throw itemError;
      setCart([]); await loadOrders(); setNotice('Order placed successfully!'); setView('orders');
    }catch(err){setNotice(err.message);}
    finally{setBusy(false);}
  }
  async function uploadImage(e){
    const file=e.target.files?.[0]; if(!file) return;
    setBusy(true); setNotice('Image upload agthide...');
    try{
      const path=`${session.user.id}/${Date.now()}-${file.name.replace(/\s+/g,'-')}`;
      const {error}=await supabase.storage.from('product-images').upload(path,file,{upsert:true});
      if(error) throw error;
      const {data}=supabase.storage.from('product-images').getPublicUrl(path);
      setProduct(p=>({...p,image_url:data.publicUrl}));
      setNotice('Image upload aaythu ✅');
    }catch(err){setNotice(err.message);}
    finally{setBusy(false);}
  }
  async function addProduct(e){
    e.preventDefault();
    if(!profile || profile.role!=='seller'){setNotice('Seller account required.');return;}
    setBusy(true);
    try{
      const myShop=shop || await ensureShop(profile);
      if(!myShop) throw new Error('Shop create aaglilla, matte try madi.');
      const {error}=await supabase.from('products').insert({shop_id:myShop.id,seller_id:session.user.id,name:product.name,price:Number(product.price),category:product.category,description:product.description,image_url:product.image_url||null,is_active:true});
      if(error) throw error;
      setProduct({name:'',price:'',category:'Daily Needs',description:'',image_url:''});
      await loadProducts(); setNotice('Product add aaythu ✅'); setView('home');
    }catch(err){setNotice(err.message);}
    finally{setBusy(false);}
  }
  async function updateOrderStatus(id,status){
    const {error}=await supabase.from('orders').update({status}).eq('id',id);
    setNotice(error?error.message:'Order status updated.'); loadOrders();
  }
  const visible=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&(`${p.name} ${p.shop_name||''} ${p.category||''}`).toLowerCase().includes(query.toLowerCase())),[products,query,category]);
  const isAdmin=profile?.role==='admin', isSeller=profile?.role==='seller';
  const nav=(v)=>{setView(v);setMobileMenu(false);window.scrollTo({top:0,behavior:'smooth'});};
  return <div>
    <header className="topbar"><div className="brand" onClick={()=>nav('home')}><span className="pin">📍</span>ASK<span className="gradient">ME4U</span><small>Keliddu Ella Sigatte</small></div>
      <button className="mobileToggle" onClick={()=>setMobileMenu(!mobileMenu)}>{mobileMenu?<X/>:<Menu/>}</button>
      <nav className={mobileMenu?'nav open':'nav'}><button onClick={()=>nav('home')}>Home</button><button onClick={()=>nav('seller')}>Sell with us</button><button onClick={()=>nav('about')}>About</button></nav>
      <div className="navActions"><span className="location"><MapPin size={16}/> Arsikere</span><button className="iconBtn" onClick={()=>nav('cart')}><ShoppingBag size={18}/> Cart ({cart.length})</button>{session?<><button className="lightBtn" onClick={()=>nav('dashboard')}>My Account</button><button className="iconBtn" onClick={signOut}><LogOut size={16}/></button></>:<button className="primaryBtn" onClick={()=>nav('auth')}>Login / Sign up</button>}</div>
    </header>
    {notice&&<div className="toast"><span>{notice}</span><button onClick={()=>setNotice('')}>×</button></div>}
    {view==='home'&&<><section className="hero"><div className="heroText"><div className="eyebrow">YOUR LOCAL MARKETPLACE · ARSIKERE</div><h1>ASK<span className="gradient">ME4U</span></h1><h2>Keliddu Ella Sigatte.</h2><p>Nimma oorina angadigalu, hotels mattu services — okkade search nalli.</p><div className="search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Enu beku? Search madi..."/></div><button className="primaryBtn big" onClick={()=>document.getElementById('market')?.scrollIntoView({behavior:'smooth'})}>🛍️ Order Madi →</button></div><div className="heroVisual"><img src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1000" alt="Biryani"/><div className="floatingCard"><b>Arsikere local shops</b><small>Everything you need, nearby.</small></div></div></section>
      <main id="market" className="section"><div className="sectionHead"><div><div className="eyebrow">EXPLORE</div><h2>Shop by category</h2></div></div><div className="categoryRow">{categories.map(c=><button key={c} className={category===c?'category active':'category'} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="sectionHead"><div><h2>Products & shops</h2></div><span>{visible.length} items</span></div><div className="productGrid">{visible.map(p=><article className="productCard" key={p.id}><img src={p.image_url||'https://images.unsplash.com/photo-1542838132-92c53300491e?w=700'} alt={p.name}/><div className="productInfo"><div className="shopName"><Store size={14}/>{p.shop_name}</div><h3>{p.name}</h3><p>{p.description||p.category}</p><div className="productBottom"><b>{money(p.price)}</b><button className="primaryBtn small" onClick={()=>addToCart(p)}>Add to cart</button></div></div></article>)}</div>{!visible.length&&<div className="empty">No products found.</div>}</main></>}
    {view==='auth'&&<main className="panel authPanel"><h2>{authMode==='signin'?'Sign in':'Create your account'}</h2><div className="tabs"><button className={authMode==='signin'?'selected':''} onClick={()=>setAuthMode('signin')}>Login</button><button className={authMode==='signup'?'selected':''} onClick={()=>setAuthMode('signup')}>Sign up</button></div><form onSubmit={signInOrUp}>{authMode==='signup'&&<><input required placeholder="Full name" value={auth.name} onChange={e=>setAuth({...auth,name:e.target.value})}/><input placeholder="Mobile number" value={auth.phone} onChange={e=>setAuth({...auth,phone:e.target.value})}/><label>Account type</label><select value={auth.role} onChange={e=>setAuth({...auth,role:e.target.value})}><option value="customer">Customer</option><option value="seller">Seller</option></select>{auth.role==='seller'&&<input required placeholder="Shop name" value={auth.shop} onChange={e=>setAuth({...auth,shop:e.target.value})}/>}</>}<input type="email" required placeholder="Email" value={auth.email} onChange={e=>setAuth({...auth,email:e.target.value})}/><input type="password" minLength="6" required placeholder="Password" value={auth.password} onChange={e=>setAuth({...auth,password:e.target.value})}/><button className="primaryBtn full" disabled={busy}>{busy?'Please wait...':authMode==='signin'?'Login':'Create account'}</button></form></main>}
    {view==='cart'&&<main className="section"><h2>Your cart</h2>{cart.length?<><div className="orderList">{cart.map((p,i)=><div className="orderLine" key={i}><span>{p.name} · {p.shop_name}</span><b>{money(p.price)}</b><button onClick={()=>setCart(c=>c.filter((_,j)=>j!==i))}>Remove</button></div>)}</div><h3>Total: {money(cart.reduce((s,p)=>s+Number(p.price),0))}</h3><form className="productForm" onSubmit={checkout}><input required placeholder="Your name" value={checkoutForm.name} onChange={e=>setCheckoutForm({...checkoutForm,name:e.target.value})}/><input required placeholder="Mobile number" value={checkoutForm.phone} onChange={e=>setCheckoutForm({...checkoutForm,phone:e.target.value})}/><textarea required placeholder="Delivery address" value={checkoutForm.address} onChange={e=>setCheckoutForm({...checkoutForm,address:e.target.value})}/><label>Payment</label><select value={checkoutForm.payment} onChange={e=>setCheckoutForm({...checkoutForm,payment:e.target.value})}><option value="COD">Cash on Delivery</option><option value="UPI">UPI on Delivery</option></select><button className="primaryBtn" disabled={busy}>Place order</button></form></>:<div className="empty">Cart empty ide.</div>}</main>}
    {view==='orders'&&<main className="section"><h2>My orders</h2>{orders.filter(o=>o.buyer_id===session?.user?.id).map(o=><div className="orderCard" key={o.id}><b>Order #{o.id.slice(0,8)}</b><span>{money(o.total_amount)}</span><span className="status">{o.status}</span><p>{o.payment_method} · {o.phone}</p><p>{o.delivery_address}</p>{o.order_items?.map(i=><p key={i.id}>{i.product_name} × {i.quantity}</p>)}</div>)}</main>}
    {view==='dashboard'&&<main className="section"><div className="sectionHead"><div><div className="eyebrow">ACCOUNT</div><h2>{profile?.full_name||session?.user?.email}</h2><p className="muted">Role: {profile?.role||'loading'}{shop?` · Shop: ${shop.name}`:''}</p></div><button className="lightBtn" onClick={()=>nav('orders')}>My orders</button></div>
      {isSeller&&<section className="panel"><h3><Package/> Add product</h3><form className="productForm" onSubmit={addProduct}><input required placeholder="Product name" value={product.name} onChange={e=>setProduct({...product,name:e.target.value})}/><input required type="number" min="1" placeholder="Price ₹" value={product.price} onChange={e=>setProduct({...product,price:e.target.value})}/><select value={product.category} onChange={e=>setProduct({...product,category:e.target.value})}>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select><label>Product photo select madi</label><input type="file" accept="image/*" onChange={uploadImage}/>{product.image_url&&<img src={product.image_url} alt="preview" style={{width:'100%',maxHeight:220,objectFit:'cover',borderRadius:12}}/>}<textarea placeholder="Description" value={product.description} onChange={e=>setProduct({...product,description:e.target.value})}/><button className="primaryBtn" disabled={busy}>{busy?'Please wait...':'Add product'}</button></form></section>}
      {isAdmin&&<section className="panel"><h3><ShieldCheck/> Admin</h3><p>Orders: {orders.length} · Products: {products.length}</p></section>}
      <section className="panel"><h3>Recent orders</h3>{orders.slice(0,10).map(o=><div className="orderLine" key={o.id}><span>#{o.id.slice(0,8)} · {money(o.total_amount)} · {o.status} · {o.phone||''}</span>{(isSeller||isAdmin)&&<select value={o.status} onChange={e=>updateOrderStatus(o.id,e.target.value)}><option>placed</option><option>confirmed</option><option>preparing</option><option>out_for_delivery</option><option>completed</option><option>cancelled</option></select>}</div>)}</section></main>}
    {view==='seller'&&<main className="panel authPanel"><h2>Seller aagi, business belesi!</h2><p>Account create madi Seller select madi. Shop automatic create aagutte.</p><button className="primaryBtn full" onClick={()=>{setAuthMode('signup');setAuth({...auth,role:'seller'});nav('auth');}}>Register as seller</button></main>}
    {view==='about'&&<main className="panel"><h2>About ASKME4U</h2><p>ASKME4U connects Arsikere customers with local shops. Keliddu Ella Sigatte!</p></main>}
    <footer><div className="brand">📍ASK<span className="gradient">ME4U</span><small>Keliddu Ella Sigatte</small></div><p>Supporting local businesses in Arsikere.</p></footer>
  </div>;
}
