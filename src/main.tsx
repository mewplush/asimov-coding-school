import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import '@fontsource/nunito/900.css';
import '@fontsource/cascadia-code/400.css';
import '@fontsource/cascadia-code/600.css';
import '@fontsource/cascadia-code/700.css';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(`${import.meta.env.BASE_URL}sw.js`)
      .then((registro) => {
        let recarregando = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (recarregando) return;
          recarregando = true;
          window.location.reload();
        });
        const avisar = (worker: ServiceWorker | null) => {
          if (!worker) return;
          const caixa = document.createElement('div');
          caixa.className = 'toast-atualizacao';
          caixa.setAttribute('role', 'status');
          caixa.innerHTML =
            '<span>Nova versão do Asimov disponível.</span>' +
            '<button type="button">Atualizar agora</button>' +
            '<button type="button" aria-label="Depois">Depois</button>';
          const [atualizar, depois] = caixa.querySelectorAll('button');
          atualizar.addEventListener('click', () => {
            worker.postMessage({ tipo: 'ATIVAR_NOVA_VERSAO' });
            caixa.remove();
          });
          depois.addEventListener('click', () => caixa.remove());
          document.body.appendChild(caixa);
        };
        if (registro.waiting && navigator.serviceWorker.controller) avisar(registro.waiting);
        registro.addEventListener('updatefound', () => {
          const novo = registro.installing;
          if (!novo) return;
          novo.addEventListener('statechange', () => {
            if (novo.state === 'installed' && navigator.serviceWorker.controller) avisar(novo);
          });
        });
      })
      .catch(() => undefined);
  });
}
