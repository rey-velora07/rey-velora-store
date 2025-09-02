import { useTranslation } from 'react-i18next';

export default function CustomSizeForm({ customSize, setCustomSize }){
  const { t } = useTranslation('common');
  const upd = (k) => (e) => setCustomSize({ ...customSize, [k]: e.target.value });

  return (
    <div className="grid grid-cols-2 gap-3">
      <input placeholder={t('length')} className="border p-2 rounded" value={customSize.length||''} onChange={upd('length')}/>
      <input placeholder={t('chest')} className="border p-2 rounded" value={customSize.chest||''} onChange={upd('chest')}/>
      <input placeholder={t('waist')} className="border p-2 rounded" value={customSize.waist||''} onChange={upd('waist')}/>
      <input placeholder={t('hips')} className="border p-2 rounded" value={customSize.hips||''} onChange={upd('hips')}/>
      <textarea placeholder={t('notes')} className="border p-2 rounded col-span-2" value={customSize.notes||''} onChange={upd('notes')}/>
    </div>
  );
}
