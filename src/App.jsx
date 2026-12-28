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
  const [session,setSession]=useState(null), [profile,setProfile]=useState(null);
  const [products,setProducts]=useState(demoProducts), [orders,setOrders]=useState([]);
  const [query,setQuery]=useState(''), [category,setCategory]=useState('All');
  const [view,setView]=useState('home'), [busy,setBusy]=useState(false), [notice,setNotice]=useState('');
  const [cart,setCart]=useState([]), [mobileMenu,setMobileMenu]=useState(false);
  const [authMode,setAuthMode]=useState('signin');
  const [auth,setAuth]=useState({name:'',phone:'',email:'',password:'',shop:'',role:'customer'});
  const [product,setProduct]=useState({name:'',price:'',category:'Daily Needs',description:'',image_url:''});

  useEffect(()=>{
    if(!supabaseConfigured) return;
    supabase.auth.getSession().then(({data})=>setSession(data.session));
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>setSession(s));
    return ()=>subscription.unsubscribe();
  },[]);
  useEffect(()=>{ if(session) loadProfile(); else {setProfile(null);setOrders([]);} },[session]);
  useEffect(()=>{loadProducts();},[]);
  useEffect(()=>{if(session && profile) loadOrders();},[session,profile]);

  async function loadProfile(){
    const {data,error}=await supabase.from('profiles').select('*').eq('id',session.user.id).maybeSingle();
    if(error){setNotice(error.message);return;}
    setProfile(data);
  }
  async function loadProducts(){
    if(!supabaseConfigured) return;
    const {data,error}=await supabase.from('products').select('*, shops(name)').eq('is_active',true).order('created_at',{ascending:false});
    if(!error && data?.length) setProducts(data.map(p=>({...p,shop_name:p.shops?.name || 'Local Shop'})));
  }
  async function loadOrders(){
    const {data,error}=await supabase.from('orders').select('*, order_items(*)').order('created_at',{ascending:false});
    if(!error) setOrders(data||[]);
  }
  async function signInOrUp(e){
    e.preventDefault(); setBusy(true); setNotice('');
    try{
      if(!supabaseConfigured) throw new Error('First connect your Supabase project using the .env file. See SETUP.md.');
      if(authMode==='signup'){
        const {data,error}=await supabase.auth.signUp({email:auth.email,password:auth.password,options:{data:{full_name:auth.name,phone:auth.phone,role:auth.role,shop_name:auth.shop}}});
        if(error) throw error;
        setNotice(data.session?'Account created.':'Account created. Check your email to confirm, then sign in.');
      }else{
        const {error}=await supabase.auth.signInWithPassword({email:auth.email,password:auth.password});
        if(error) throw error;
      }
    }catch(err){setNotice(err.message||'Something went wrong');}
    finally{setBusy(false);}
  }
  async function signOut(){await supabase.auth.signOut();setView('home');setNotice('Signed out.');}
  function addToCart(p){if(p.is_demo){setNotice('Demo products are for preview. Add your real products after connecting Supabase.');return;}setCart(c=>[...c,p]);setNotice(`${p.name} added to cart.`);}
  async function checkout(){
    if(!session){setView('auth');setNotice('Please sign in before placing an order.');return;}
    if(!cart.length) return;
    setBusy(true);
    try{
      const total=cart.reduce((s,p)=>s+Number(p.price),0);
      const {data:ord,error}=await supabase.from('orders').insert({buyer_id:session.user.id,total_amount:total,payment_method:'COD',payment_status:'pending',status:'placed'}).select().single();
      if(error) throw error;
      const items=cart.map(p=>({order_id:ord.id,product_id:p.id,product_name:p.name,unit_price:p.price,quantity:1,seller_id:p.seller_id,shop_id:p.shop_id}));
      const {error:itemError}=await supabase.from('order_items').insert(items);
      if(itemError) throw itemError;
      setCart([]); await loadOrders(); setNotice('Order placed successfully. Payment: Cash on Delivery.');setView('orders');
    }catch(err){setNotice(err.message);}
    finally{setBusy(false);}
  }
  async function addProduct(e){
    e.preventDefault(); if(!profile || profile.role!=='seller'){setNotice('Seller account required.');return;}
    setBusy(true);
    try{
      const {data:shop,error:shopErr}=await supabase.from('shops').select('id').eq('owner_id',session.user.id).maybeSingle();
      if(shopErr) throw shopErr;
      if(!shop) throw new Error('Your shop is awaiting admin setup/approval. Contact ASKME4U admin.');
      const {error}=await supabase.from('products').insert({shop_id:shop.id,seller_id:session.user.id,name:product.name,price:Number(product.price),category:product.category,description:product.description,image_url:product.image_url||null});
      if(error) throw error;
      setProduct({name:'',price:'',category:'Daily Needs',description:'',image_url:''});await loadProducts();setNotice('Product submitted successfully.');
    }catch(err){setNotice(err.message);}
    finally{setBusy(false);}
  }
  async function updateOrderStatus(id,status){
    const {error}=await supabase.from('orders').update({status}).eq('id',id);
    setNotice(error?error.message:'Order status updated.');loadOrders();
  }

  const visible=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&(`${p.name} ${p.shop_name||''} ${p.category||''}`).toLowerCase().includes(query.toLowerCase())),[products,query,category]);
  const isAdmin=profile?.role==='admin', isSeller=profile?.role==='seller';
  const nav=(v)=>{setView(v);setMobileMenu(false);window.scrollTo({top:0,behavior:'smooth'});};
  return <div>
    <header className="topbar"><div className="brand" onClick={()=>nav('home')}><span className="pin">📍</span>ASK<span className="gradient">ME4U</span><small>Keliddu Ella Sigatte</small></div>
      <button className="mobileToggle" onClick={()=>setMobileMenu(!mobileMenu)}>{mobileMenu?<X/>:<Menu/>}</button>
      <nav className={mobileMenu?'nav open':'nav'}><button onClick={()=>nav('home')}>Home</button><button onClick={()=>nav('home')}>Shops</button><button onClick={()=>nav('home')}>Categories</button><button onClick={()=>nav('seller')}>Sell with us</button><button onClick={()=>nav('about')}>About</button></nav>
      <div className="navActions"><span className="location"><MapPin size={16}/> Arsikere</span><button className="iconBtn" onClick={()=>nav('cart')}><ShoppingBag size={18}/> Cart ({cart.length})</button>{session?<><button className="lightBtn" onClick={()=>nav('dashboard')}>My Account</button><button className="iconBtn" onClick={signOut}><LogOut size={16}/></button></>:<button className="primaryBtn" onClick={()=>nav('auth')}>Login / Sign up</button>}</div>
    </header>
    {!supabaseConfigured&&<div className="setupNotice">Preview mode: connect Supabase to enable real accounts, orders and seller features. Follow <b>SETUP.md</b> in the project ZIP.</div>}
    {notice&&<div className="toast"><span>{notice}</span><button onClick={()=>setNotice('')}>×</button></div>}
    {view==='home'&&<><section className="hero"><div className="heroText"><div className="eyebrow">YOUR LOCAL MARKETPLACE · ARSIKERE</div><h1>ASK<span className="gradient">ME4U</span></h1><h2>Keliddu Ella Sigatte.</h2><h3>Swalpa Kelasa, <em>Ellarigu Anukula</em></h3><p>Nimma oorina angadigalu, hotels mattu services — okkade search nalli.</p><div className="search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Enu beku? Search madi..."/></div><div className="heroTags"><span>Biryani</span><span>Hotels</span><span>Kirana</span><span>Mobile</span><span>Medicine</span></div><button className="primaryBtn big" onClick={()=>document.getElementById('market')?.scrollIntoView({behavior:'smooth'})}>🛍️ Order Madi <span>→</span></button></div><div className="heroVisual"><img src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1000" alt="Biryani"/><div className="floatingCard"><b>Arsikere local shops</b><small>Everything you need, nearby.</small></div></div></section>
      <section className="trust"><div>✓ Trusted local shops</div><div>✓ Easy ordering</div><div>✓ Local business support</div></section>
      <main id="market" className="section"><div className="sectionHead"><div><div className="eyebrow">EXPLORE YOUR TOWN</div><h2>Shop by category</h2></div></div><div className="categoryRow">{categories.map(c=><button key={c} className={category===c?'category active':'category'} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="sectionHead"><div><div className="eyebrow">HANDPICKED FOR YOU</div><h2>Featured products & shops</h2></div><span>{visible.length} items</span></div><div className="productGrid">{visible.map(p=><article className="productCard" key={p.id}><img src={p.image_url||'https://images.unsplash.com/photo-1542838132-92c53300491e?w=700'} alt={p.name}/><div className="productInfo"><div className="shopName"><Store size={14}/>{p.shop_name}</div><h3>{p.name}</h3><p>{p.description||p.category}</p><div className="productBottom"><b>{money(p.price)}</b><button className="primaryBtn small" onClick={()=>addToCart(p)}>Add to cart</button></div></div></article>)}</div>{!visible.length&&<div className="empty">No products found. Try another search.</div>}</main></>}
    {view==='auth'&&<main className="panel authPanel"><div className="eyebrow">WELCOME TO ASKME4U</div><h2>{authMode==='signin'?'Sign in':'Create your account'}</h2><div className="tabs"><button className={authMode==='signin'?'selected':''} onClick={()=>setAuthMode('signin')}>Login</button><button className={authMode==='signup'?'selected':''} onClick={()=>setAuthMode('signup')}>Sign up</button></div><form onSubmit={signInOrUp}>{authMode==='signup'&&<><input required placeholder="Full name" value={auth.name} onChange={e=>setAuth({...auth,name:e.target.value})}/><input placeholder="Mobile number" value={auth.phone} onChange={e=>setAuth({...auth,phone:e.target.value})}/><label>Account type</label><select value={auth.role} onChange={e=>setAuth({...auth,role:e.target.value})}><option value="customer">Customer</option><option value="seller">Seller</option></select>{auth.role==='seller'&&<input required placeholder="Shop name" value={auth.shop} onChange={e=>setAuth({...auth,shop:e.target.value})}/>}</>}<input type="email" required placeholder="Email address" value={auth.email} onChange={e=>setAuth({...auth,email:e.target.value})}/><input type="password" minLength="6" required placeholder="Password (min 6 characters)" value={auth.password} onChange={e=>setAuth({...auth,password:e.target.value})}/><button className="primaryBtn full" disabled={busy}>{busy?'Please wait...':authMode==='signin'?'Login':'Create account'}</button></form><p className="muted">Use a valid email. Supabase may ask you to confirm it.</p></main>}
    {view==='cart'&&<main className="section"><h2>Your cart</h2>{cart.length? <><div className="orderList">{cart.map((p,i)=><div className="orderLine" key={i}><span>{p.name} · {p.shop_name}</span><b>{money(p.price)}</b><button onClick={()=>setCart(c=>c.filter((_,j)=>j!==i))}>Remove</button></div>)}</div><h3>Total: {money(cart.reduce((s,p)=>s+Number(p.price),0))}</h3><p>Payment method: Cash on Delivery (COD)</p><button className="primaryBtn" disabled={busy} onClick={checkout}>Place order</button></>:<div className="empty">Your cart is empty.</div>}</main>}
    {view==='orders'&&<main className="section"><h2>My orders</h2>{orders.filter(o=>o.buyer_id===session?.user?.id).map(o=><div className="orderCard" key={o.id}><b>Order #{o.id.slice(0,8)}</b><span>{money(o.total_amount)}</span><span className="status">{o.status}</span>{o.order_items?.map(i=><p key={i.id}>{i.product_name} × {i.quantity}</p>)}</div>)}{!orders.some(o=>o.buyer_id===session?.user?.id)&&<div className="empty">No orders yet.</div>}</main>}
    {view==='dashboard'&&<main className="section"><div className="sectionHead"><div><div className="eyebrow">ACCOUNT</div><h2>{profile?.full_name||session?.user?.email}</h2><p className="muted">Role: {profile?.role||'profile loading'}</p></div><button className="lightBtn" onClick={()=>nav('orders')}>My orders</button></div>{isSeller&&<section className="panel"><h3><Package/> Add a product</h3><form className="productForm" onSubmit={addProduct}><input required placeholder="Product name" value={product.name} onChange={e=>setProduct({...product,name:e.target.value})}/><input required type="number" min="1" placeholder="Price ₹" value={product.price} onChange={e=>setProduct({...product,price:e.target.value})}/><select value={product.category} onChange={e=>setProduct({...product,category:e.target.value})}>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select><input placeholder="Image URL (optional)" value={product.image_url} onChange={e=>setProduct({...product,image_url:e.target.value})}/><textarea placeholder="Description" value={product.description} onChange={e=>setProduct({...product,description:e.target.value})}/><button className="primaryBtn" disabled={busy}>Add product</button></form></section>}{isAdmin&&<section className="panel"><h3><ShieldCheck/> Admin overview</h3><p>Orders: {orders.length}</p><p>Products: {products.length}</p><p>Seller/shop approvals should be managed through the Supabase dashboard until the admin workflow is enabled.</p></section>}<section className="panel"><h3>Recent orders</h3>{orders.slice(0,10).map(o=><div className="orderLine" key={o.id}><span>#{o.id.slice(0,8)} · {money(o.total_amount)} · {o.status}</span>{(isSeller||isAdmin)&&<select value={o.status} onChange={e=>updateOrderStatus(o.id,e.target.value)}><option>placed</option><option>confirmed</option><option>preparing</option><option>out_for_delivery</option><option>completed</option><option>cancelled</option></select>}</div>)}</section></main>}
    {view==='seller'&&<main className="panel authPanel"><div className="poster"><h2>Seller aagi, business belesi!</h2><p>Join local customers across Arsikere.</p></div><h2>Start selling on ASKME4U</h2><p>Create an account and choose Seller as account type. Your shop will need admin approval before products can go live.</p><button className="primaryBtn full" onClick={()=>{setAuthMode('signup');setAuth({...auth,role:'seller'});nav('auth')}}>Register as seller</button></main>}
    {view==='about'&&<main className="panel"><h2>About ASKME4U</h2><p>ASKME4U connects Arsikere customers with local shops, hotels and services. Keliddu Ella Sigatte!</p></main>}
    <footer><div className="brand">📍ASK<span className="gradient">ME4U</span><small>Keliddu Ella Sigatte</small></div><p>Supporting local businesses in Arsikere.</p><small>© {new Date().getFullYear()} ASKME4U. All rights reserved.</small></footer>
  </div>;
}