import { Routes } from '@angular/router';
import { EstudiantesPage } from './pages/estudiantes-page/estudiantes-page';
import { DocentesPage } from './pages/docentes-page/docentes-page';

export const routes: Routes = [
    { path: 'estudiantes', component: EstudiantesPage },
    { path: 'docentes', component: DocentesPage },
    { path: '', redirectTo: 'estudiantes', pathMatch: 'full' }
];