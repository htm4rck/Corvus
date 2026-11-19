import { ASSISTANT_CONFIG, manualAssistantConfig } from '@tordo-io/assistant-ui';
import { OPERATIONAL_MANUALS } from './operational-manuals.generated';
import { SCREEN_GUIDES } from './screen-guides.generated';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AssistantRoute } from './assistant-route';

export const ASSISTANT_PROVIDER = { provide: ASSISTANT_CONFIG, useFactory: () => { const route = inject(AssistantRoute), router = inject(Router);
 return manualAssistantConfig({ application: 'corvus', label: 'Corvus', manualRoot: '/manuals', fullManualId: 'corvus-manual-usuario', manuals: OPERATIONAL_MANUALS, guides: SCREEN_GUIDES, cookieSession: true, route: () => route.route() ?? router.url });
} };
