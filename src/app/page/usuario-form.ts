import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { UsuarioService } from '../service/usuario.service';
import { Usuario } from '../model/usuario';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './usuario-form.html',
  styleUrls: ['./usuario-form.css']
})
export class UsuarioFormComponent implements OnInit {

  usuario: Usuario = {
    nombre: '',
    email: '',
    edad: 18
  };

  esEditar: boolean = false;

  constructor(
    private usuarioService: UsuarioService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    
    if (id) {
      this.esEditar = true;
      this.usuarioService.buscarId(id).subscribe({
        next: (data) => {
          this.usuario = data;
        },
        error: (err) => {
          console.error('Error al cargar el usuario:', err);
        }
      });
    }
  }

  guardar(): void {
    if (this.esEditar && this.usuario._id) {
      this.usuarioService.actualizar(this.usuario._id, this.usuario).subscribe({
        next: () => {
          alert('¡Usuario actualizado con éxito!');
          this.router.navigate(['/']);
        },
        error: (err) => console.error('Error al actualizar:', err)
      });
    } else {
      this.usuarioService.crear(this.usuario).subscribe({
        next: () => {
          alert('¡Usuario creado con éxito!');
          this.router.navigate(['/']);
        },
        error: (err) => console.error('Error al crear:', err)
      });
    }
  }
}