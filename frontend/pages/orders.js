import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

export default function Orders(){
  const { t } = useTranslation('common');
  const [orders,setOrders]=useState([]);

  useEffect(()=>{
    fetch(process.env.NEXT_PUBLIC_API_URL + '/api/orders')
      .then(r=>r.json()).then(setOrders)
      .catch(()=>setOrders([]));
  },[]);

  return (
    <div>
      <Navbar />
      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">{t('orders')}</h1>
        {orders.map(o=>(
          <div key={o._id} className="border rounded p-4 mb-3">
            <p>{t('status')}: <b>{o.status}</b></p>
            <p>{t('total')}: <b>${o.subtotal}</b></p>
            <ul className="list-disc ml-5 mt-2">
              {o.items.map((it,idx)=>(
                <li key={idx}>
                  x{it.quantity} — ${it.unitPrice} → ${it.lineTotal}
                  {it.size ? ` | ${it.size}` : ''}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </main>
      <Footer />
    </div>
  );
}
