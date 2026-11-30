import { useState } from 'react';
import SiteFooter from './components/SiteFooter';
import {siteFooterData} from './data/siteFooterData';
export default function App() {
  const [variant, setVariant] = useState('simple');
  const [theme, setTheme]= useState('light');

  return(
    <div className="min-h-screen flex flex-col justify-between font-sans">
      <main className="p-8">
        <h1 className="text-2xl font-bold text-navy"> Theme & Layout Demo</h1>
        <div className="mt-4 flex gap-2">
          <button type ="button"
          onClick={() => setVariant('simple')}
          className="px-4 py-2 rounded border border-navy text-navy"
          >
            Simple
          </button>

          <button type="button"
          onClick={() => setVariant('columns')}
          className="px-4 py-2 rounded border border-navy text-navy"
          >
            Columns
          </button>
          <button type="button"
          onClick={() => setVariant('centred')}
          className="px-4 py-2 rounded border border-navy text-navy"
          >
            Centred
          </button>
        </div>
        <div className="mt-4 flex gap-2">
          <button type="button"
          onClick={() => setTheme('light')}
          className="px-4 py-2 rounded border border-violet-accent text-violet-accent"
          >
            Light
          </button>
          <button type="button"
          onClick={() => setTheme('dark')}
          className="px-4 py-2 rounded border border-violet-accent text-violet-accent"
          >
            Dark
          </button>
        </div>
      </main>
      <SiteFooter variant={variant} theme={theme} config={siteFooterData} />
    </div>
  );
}
