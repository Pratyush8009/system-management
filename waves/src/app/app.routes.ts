import { Routes } from '@angular/router';
import { UnitPage } from './pages/unit-page/unit-page';
import { SystemPage } from './pages/system-page/system-page';
import { Home } from './pages/home/home';
import { ConfigurePage } from './pages/configure-page/configure-page';
import { UnitInfo } from './components/unit-info/unit-info';
export const routes: Routes = [
    { path: 'unit/system/:id', component: SystemPage },
    { path: 'unit/:id', component: UnitPage },
    { path: 'unit/system/subsystem/configure/:id', component: ConfigurePage },

    { path: '', component: Home },
];

