import { describe, it, expect } from 'vitest';
import { DOCUMENT, Injector, runInInjectionContext, signal } from '@angular/core';
import { Api } from '../api';
import { screenGuidesConfig } from './screen-guides.config';

describe('guide authentication in the analytics workspace', () => {
  it('uses only the Tordo user cookie and invalidates workspace and cookie changes', () => {
    const api = { session: signal({ tenant: 'B20123456789', token: 'private-service-credential' }) };
    const document = { cookie: '__Host-tordo-xsrf=public-proof' };
    const injector = Injector.create({ providers: [{ provide: Api, useValue: api }, { provide: DOCUMENT, useValue: document }] });
    const config = runInInjectionContext(injector, screenGuidesConfig), first = config.snapshot();
    expect(first?.withCredentials).toBe(true);expect(first?.headers).toBeUndefined();
    expect(JSON.stringify(first)).not.toContain('private-service-credential');
    api.session.set({ tenant: 'B20999999990', token: 'another-service-credential' });
    expect(config.snapshot()?.identityKey).not.toEqual(first?.identityKey);
    api.session.set({ tenant: 'B20123456789', token: 'private-service-credential' });
    const second = config.snapshot();expect(second?.identityKey).not.toEqual(first?.identityKey);
    document.cookie = '__Host-tordo-xsrf=another-user-proof';expect(config.snapshot()?.identityKey).not.toEqual(second?.identityKey);
    api.session.set({ tenant: '', token: '' });expect(config.snapshot()).toBeNull();
  });
});
