import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';
import en from './i18n/en.js';
import fr from './i18n/fr.js';
import ar from './i18n/ar.js';
import es from './i18n/es.js';
import { basenameFor, localizedPath } from './i18n/locale.js';
import { doctors } from './data/doctors.js';
import { getAllStaticPosts } from './data/blogPosts.js';

export * from './i18n/locale.js';
export const dictionaries = { en, fr, ar, es };
export { doctors, getAllStaticPosts };

export async function render(lang, path) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <App
        lang={lang}
        t={dictionaries[lang]}
        Router={StaticRouter}
        routerProps={{ basename: basenameFor(lang) || '/', location: localizedPath(lang, path) }}
      />
    </StrictMode>,
    // Keep page content in place: crawlers that skip JavaScript must see it.
    { progressiveChunkSize: Infinity },
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
