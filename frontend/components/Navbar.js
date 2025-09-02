import Link from 'next/link';
import { useRouter } from 'next/router';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar(){
  const { t } = useTranslation('common');
  const router = useRouter();
  return (
    <nav className="w-full bg-blue-600 text-white px-4 py-3 flex items-center justify-between">
      <Link href="/"><span className="font-bold">{t('brand')}</span></Link>
      <div className="flex items-center gap-4">
        <Link href="/">{t('home')}</Link>
        <Link href="/orders">{t('orders')}</Link>
        <Link href="/admin">{t('admin')}</Link>
        <Link href="/login">{t('login')}</Link>
        <LanguageSwitcher />
      </div>
    </nav>
  );
}
