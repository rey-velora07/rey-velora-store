import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomSizeForm from '@/components/CustomSizeForm';
import { useTranslation } from 'react-i18next';

export default function ProductPage(){
  const router = useRouter();
  const { id } = router.query;
  const { t, i18n } = useTranslation('common');
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('');
  const [customSize, setCustomSize] = useState({});
  const [useCustom, setUseCustom] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (!id) return;
    fetch(process.env.NEXT_PUBLIC_API_URL + '/api/products/' + id)
      .then(r => r.json()).then(setProduct);
  }, [id]);

  if (!product) return <div>...</div>;
  const name = product.name?.[i18n.language] || product.name?.en || product.name?.ar;

  const buyNow = async () => {
    const payload = {
      email,
      userId: null,
      items: [{
        productId: product._id,
        quantity,
        size: useCustom ? '' : size,
        customSize: useCustom ? customSize : {}
      }]
    };
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
  };

  return (
    <div>
      <Navbar />
      <main className="max-w-4xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <img src={product.image || '/logo.png'} className="w-full rounded"/>
          <div>
            <h1 className="text-2xl font-bold">{name}</h1>
            <p className="text-gray-600 my-2">{(product.description?.[i18n.language] || '')}</p>
            <p className="font-semibold mb-3">{t('price')}: ${product.price}</p>

            <div className="mb-3">
              <label className="block mb-1">{t('email')}</label>
              <input className="border p-2 rounded w-full" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@email.com"/>
            </div>

            <div className="flex gap-3 items-center mb-3">
              <label>{t('quantity')}</label>
              <input type="number" min={1} className="border p-2 rounded w-20" value={quantity} onChange={e=>setQuantity(+e.target.value || 1)}/>
            </div>

            <div className="mb-3">
              <button onClick={()=>setUseCustom(!useCustom)} className="px-3 py-2 border rounded mr-2">
                {t('custom_size')}
              </button>
              {!useCustom && (
                <select className="border p-2 rounded" value={size} onChange={e=>setSize(e.target.value)}>
                  <option value="">--</option>
                  {product.sizes?.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              )}
            </div>

            {useCustom && <CustomSizeForm customSize={customSize} setCustomSize={setCustomSize}/>}

            <button onClick={buyNow} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
              {t('buy_now')}
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
