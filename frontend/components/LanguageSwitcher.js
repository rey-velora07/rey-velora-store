import { useRouter } from 'next/router';

export default function LanguageSwitcher(){
  const router = useRouter();
  const change = (loc) => router.push(router.pathname, router.asPath, { locale: loc });
  const current = router.locale || 'ar';
  return (
    <div className="space-x-2">
      <button onClick={()=>change('ar')} className={current==='ar'?'font-bold underline':''}>عربي</button>
      <button onClick={()=>change('en')} className={current==='en'?'font-bold underline':''}>English</button>
    </div>
  );
}
