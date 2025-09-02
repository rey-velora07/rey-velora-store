import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ThemeEditor from '@/components/ThemeEditor';
import { useTranslation } from 'react-i18next';

export default function Admin(){
  const { t } = useTranslation('common');
  const [products,setProducts]=useState([]);
  const [form,setForm]=useState({
    nameAr:'', nameEn:'', descAr:'', descEn:'',
    price:0, sizes:'S,M,L', image:''
  });
  const [theme,setTheme]=useState({ primary:'#2563eb', secondary:'#10b981', bg:'#f3f4f6' });

  const load = async()=> {
    const r=await fetch(process.env.NEXT_PUBLIC_API_URL + '/api/products'); 
    setProducts(await r.json());
  };
  useEffect(()=>{ load(); },[]);

  const save = async()=>{
    const body = {
      name: { ar: form.nameAr, en: form.nameEn },
      description: { ar: form.descAr, en: form.descEn },
      price: Number(form.price),
      sizes: form.sizes.split(',').map(s=>s.trim()),
      image: form.image
    };
    await fetch(process.env.NEXT_PUBLIC_API_URL + '/api/products', {
      method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body)
    });
    setForm({nameAr:'',nameEn:'',descAr:'',descEn:'',price:0,sizes:'S,M,L',image:''});
    load();
  };

  const del = async(id)=>{
    await fetch(process.env.NEXT_PUBLIC_API_URL + '/api/products/'+id, { method:'DELETE' });
    load();
  };

  return (
    <div>
      <Navbar />
      <main className="max-w-6xl mx-auto p-6 space-y-6">
        <ThemeEditor theme={theme} setTheme={setTheme} />
        <div className="border rounded p-4">
          <h2 className="font-semibold mb-3">{t('products')}</h2>
          <div className="grid grid-cols-2 gap-3">
            <input className="border p-2 rounded" placeholder="الاسم (AR)"
              value={form.nameAr} onChange={e=>setForm({...form,nameAr:e.target.value})}/>
            <input className="border p-2 rounded" placeholder="Name (EN)"
              value={form.nameEn} onChange={e=>setForm({...form,nameEn:e.target.value})}/>
            <input className="border p-2 rounded" placeholder="الوصف (AR)"
              value={form.descAr} onChange={e=>setForm({...form,descAr:e.target.value})}/>
            <input className="border p-2 rounded" placeholder="Description (EN)"
              value={form.descEn} onChange={e=>setForm({...form,descEn:e.target.value})}/>
            <input className="border p-2 rounded" placeholder="Image URL"
              value={form.image} onChange={e=>setForm({...form,image:e.target.value})}/>
            <input className="border p-2 rounded" placeholder="Sizes (S,M,L)"
              value={form.sizes} onChange={e=>setForm({...form,sizes:e.target.value})}/>
            <input type="number" className="border p-2 rounded" placeholder="Price"
              value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/>
          </div>
          <button onClick={save} className="mt-3 bg-green-600 text-white px-4 py-2 rounded">{t('submit')}</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map(p=>(
            <div key={p._id} className="border rounded p-3">
              <img src={p.image||'/logo.png'} className="w-full h-36 object-cover rounded"/>
              <div className="mt-2 font-semibold">{p.name?.ar || p.name?.en}</div>
              <div className="text-sm text-gray-600">${p.price}</div>
              <button onClick={()=>del(p._id)} className="mt-2 bg-red-600 text-white px-3 py-1 rounded">Delete</button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
