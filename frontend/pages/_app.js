import '@/styles/globals.css';
import { appWithTranslation } from 'next-i18next';
import Head from 'next/head';
import { useRouter } from 'next/router';

function App({ Component, pageProps }){
  const { locale } = useRouter();
  return (
    <>
      <Head><html lang={locale || 'ar'} /></Head>
      <Component {...pageProps} />
    </>
  );
}
export default appWithTranslation(App);
