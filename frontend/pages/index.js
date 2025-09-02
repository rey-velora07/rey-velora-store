import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { useTranslation } from 'react-i18next';

export default function Home(){
  const [products, setProducts] = useState([]);
  const { t } = useTranslation('common');

  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_API_URL + '/api/products')
      .then(r => r.json()).then(setProducts)
      .catch(()=>setProducts([]));
  }, []);

  return (
    <div>
      <Navbar />
      <main className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-center mb-6">{t('welcome')}</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      </main>
      <Footer />
    </div>
  );
}
