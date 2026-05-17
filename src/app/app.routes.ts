import { Routes } from '@angular/router';
import { UsuarioListComponent } from './page/usuario-list';
import { UsuarioFormComponent } from './page/usuario-form';

export const routes: Routes = [
  { path: '', component: UsuarioListComponent },

  { path: 'nuevo', component: UsuarioFormComponent },

  { path: 'editar/:id', component: UsuarioFormComponent },

  { path: '**', redirectTo: '' }
];