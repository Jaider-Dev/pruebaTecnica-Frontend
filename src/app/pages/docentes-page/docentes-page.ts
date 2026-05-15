import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../components/navbar/navbar';
import { DocenteService } from '../../services/docente.service';
import { Docente } from '../../models/docente.model';

@Component({
  selector: 'app-docentes-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Navbar],
  templateUrl: './docentes-page.html',
  styleUrl: './docentes-page.css',
})
export class DocentesPage implements OnInit {
  private fb = inject(FormBuilder);
  private docenteService = inject(DocenteService);
  private cdr = inject(ChangeDetectorRef);

  formDocente: FormGroup = this.fb.group({
    id: [null, Validators.required],
    nombres: ['', Validators.required],
    apellidos: ['', Validators.required],
    gradoEscolaridad: ['', Validators.required],
    idTipoDocumento: [1],
    numeroDocumento: ['000'],
    idGradoResponsable: [1],
    email: [''],
    celular: ['']
  });

  docentes: Docente[] = [];
  idEditar: number | null = null;

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos() {
    this.docenteService.listar().subscribe({
      next: (res) => {
        this.docentes = res.data;
        this.cdr.markForCheck();
      },
      error: (err) => console.error(err)
    });
  }

  guardar() {
    if (this.formDocente.valid) {
      if (this.idEditar) {
        const docente = { ...this.formDocente.value, id: this.idEditar } as Docente;
        this.docenteService.actualizar(this.idEditar, docente).subscribe({
          next: () => {
            this.cargarDatos();
            this.resetForm();
          },
          error: (err) => console.error(err)
        });
      } else {
        this.docenteService.crear(this.formDocente.value as Docente).subscribe({
          next: () => {
            this.cargarDatos();
            this.resetForm();
          },
          error: (err) => console.error(err)
        });
      }
    }
  }

  editar(doc: Docente) {
    this.idEditar = doc.id!;
    this.formDocente.patchValue(doc);
    // Para docentes, el ID es manual. Se deshabilita al editar.
    this.formDocente.get('id')?.disable();
  }

  resetForm() {
    this.idEditar = null;
    this.formDocente.get('id')?.enable();
    this.formDocente.reset({ idTipoDocumento: 1, numeroDocumento: '000', idGradoResponsable: 1 });
  }

  eliminar(id: number) {
    this.docenteService.eliminar(id).subscribe({
      next: () => this.cargarDatos(),
      error: (err) => console.error(err)
    });
  }
}
