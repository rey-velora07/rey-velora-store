import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/router';

export default function ProductCard({ product }){
  const { t } = useTranslation('common');
  const { locale } = useRouter();
  const name = product.name?.[locale] || product.name?.en || product.name?.ar;
  return (
    <div className="border rounded-lg p-3 shadow-sm">
      <img src={product.image || '/logo.png'} alt={name} className="w-full h-40 object-cover rounded"/>
      <h3 className="mt-3 font-semibold">{name}</h3>
      <p className="text-gray-600">{t('price')}: ${product.price}</p>
      <Link href={`/product/${product._id}`} className="inline-block mt-2 bg-blue-600 text-white px-3 py-2 rounded">
        {t('add_to_cart')}
      </Link>
    </div>
  );
}
