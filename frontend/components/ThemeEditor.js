import { useTranslation } from 'react-i18next';

export default function ThemeEditor({ theme, setTheme }){
  const { t } = useTranslation('common');
  const upd = (k) => (e) => setTheme({ ...theme, [k]: e.target.value });

  return (
    <div className="border rounded p-4">
      <h3 className="font-semibold mb-2">{t('theme_editor')}</h3>
      <div className="flex gap-3 items-center">
        <label>{t('primary')}</label><input type="color" value={theme.primary} onChange={upd('primary')}/>
        <label>{t('secondary')}</label><input type="color" value={theme.secondary} onChange={upd('secondary')}/>
        <label>{t('background')}</label><input type="color" value={theme.bg} onChange={upd('bg')}/>
      </div>
    </div>
  );
}
