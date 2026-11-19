import { Routes } from '@angular/router';
export const routes: Routes = [{path:'manuals',loadComponent:()=>import('@tordo-io/assistant-ui').then(m=>m.AssistantManualPageComponent)},{path:'manuals/:id',loadComponent:()=>import('@tordo-io/assistant-ui').then(m=>m.AssistantManualPageComponent)},{path:'',loadComponent:()=>import('./features/workspace/workspace').then(m=>m.Workspace)}];
