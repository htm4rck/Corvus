import { AssistantHostComponent } from '@tordo-io/assistant-ui';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({selector:'app-root',imports:[AssistantHostComponent,RouterOutlet],template:'<router-outlet /><tordo-assistant-host />'})
export class App {}
