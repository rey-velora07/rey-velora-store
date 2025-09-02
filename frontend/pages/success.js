import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

export default function Success(){
  const { t } = useTranslation('common');
  return (
    <div>
      <Navbar />
      <main className="max-w-3xl mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold">{t('success_title')}</h1>
        <p className="mt-2">شكراً لطلبك! 👍</p>
      </main>
      <Footer />
    </div>
  );
}
