import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar/navbar';
import { EstudianteService } from '../../services/estudiante.service';
import { Estudiante } from '../../models/estudiante.model';

@Component({
  selector: 'app-estudiantes-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Navbar],
  templateUrl: './estudiantes-page.html',
  styleUrl: './estudiantes-page.css',
})
export class EstudiantesPage implements OnInit {
  private fb = inject(FormBuilder);
  private estudianteService = inject(EstudianteService);
  private cdr = inject(ChangeDetectorRef);

  form: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    apellidos: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    celular: ['', Validators.required],
    idTipoDocumento: [1],
    numeroDocumento: ['000'],
    idGrado: [1],
    idDane: [1]
  });

  lista: Estudiante[] = [];
  idEditar: number | null = null;

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos() {
    this.estudianteService.listar().subscribe({
      next: (res) => {
        this.lista = res.data;
        this.cdr.markForCheck();
      },
      error: (err) => console.error(err)
    });
  }

  guardar() {
    if (this.form.valid) {
      if (this.idEditar) {
        const estudiante = { ...this.form.value, id: this.idEditar } as Estudiante;
        this.estudianteService.actualizar(this.idEditar, estudiante).subscribe({
          next: () => {
            this.cargarDatos();
            this.resetForm();
          },
          error: (err) => console.error(err)
        });
      } else {
        this.estudianteService.crear(this.form.value as Estudiante).subscribe({
          next: () => {
            this.cargarDatos();
            this.resetForm();
          },
          error: (err) => console.error(err)
        });
      }
    }
  }

  editar(item: Estudiante) {
    this.idEditar = item.id!;
    this.form.patchValue(item);
  }

  resetForm() {
    this.idEditar = null;
    this.form.reset({ idTipoDocumento: 1, numeroDocumento: '000', idGrado: 1, idDane: 1 });
  }

  eliminar(id: number) {
    this.estudianteService.eliminar(id).subscribe({
      next: () => this.cargarDatos(),
      error: (err) => console.error(err)
    });
  }
}
