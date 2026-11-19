import { DOCUMENT, inject, Provider } from '@angular/core';
import { SCREEN_GUIDES_CONFIG, ScreenGuidesConfig } from '@tordo-io/assistant-ui/guides';
import { Api } from '../api';
import { SCREEN_GUIDES } from './screen-guides.generated';

export function screenGuidesConfig(): ScreenGuidesConfig {
  const api = inject(Api), document = inject(DOCUMENT);
  let previous: ReturnType<typeof api.session> | undefined;
  let revision = 0;
  return {
    guides: SCREEN_GUIDES,
    accessHint: 'Selecciona una empresa en Acceso al espacio de trabajo. Para consultar las guías necesitas también una sesión de usuario en Tordo.',
    snapshot: () => {
      const session = api.session();
      if (session !== previous) { previous = session; revision++; }
      const proof = document.cookie.split(';').map(value => value.trim()).find(value => value.startsWith('__Host-tordo-xsrf=')) ?? '';
      return session.tenant ? { businessCode: session.tenant, identityKey: JSON.stringify([revision, proof]), withCredentials: true } : null;
    },
  };
}
export const SCREEN_GUIDES_PROVIDER: Provider = { provide: SCREEN_GUIDES_CONFIG, useFactory: screenGuidesConfig };
