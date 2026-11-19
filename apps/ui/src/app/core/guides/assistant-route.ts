import { Service, signal } from '@angular/core';
@Service()
export class AssistantRoute { readonly route = signal<string | null>(null); }
