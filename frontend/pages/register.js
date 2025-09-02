import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useTranslation } from 'react-i18next';

export default function Register(){
  const { t } = useTranslation('common');
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  const submit = async (e)=>{
    e.preventDefault();
    const res = await fetch(process.env.NEXT_PUBLIC_API_URL + '/api/auth/register', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    alert(data.message || 'OK');
  };

  return (
    <div>
      <Navbar />
      <main className="max-w-md mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">{t('register')}</h1>
        <form onSubmit={submit} className="space-y-3">
          <input className="border p-2 rounded w-full" placeholder={t('name')} value={name} onChange={e=>setName(e.target.value)}/>
          <input className="border p-2 rounded w-full" placeholder={t('email')} value={email} onChange={e=>setEmail(e.target.value)}/>
          <input className="border p-2 rounded w-full" type="password" placeholder={t('password')} value={password} onChange={e=>setPassword(e.target.value)}/>
          <button className="bg-green-600 text-white px-4 py-2 rounded">{t('register')}</button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
