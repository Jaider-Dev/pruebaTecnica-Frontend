import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse } from '../models/api-response.model';
import { Docente } from '../models/docente.model';

@Injectable({ providedIn: 'root' })
export class DocenteService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/docentes';

  listar(): Observable<ApiResponse<Docente[]>> {
    return this.http.get<ApiResponse<Docente[]>>(this.apiUrl);
  }

  crear(docente: Docente): Observable<ApiResponse<Docente>> {
    return this.http.post<ApiResponse<Docente>>(this.apiUrl, docente);
  }

  actualizar(id: number, docente: Docente): Observable<ApiResponse<Docente>> {
    return this.http.put<ApiResponse<Docente>>(`${this.apiUrl}/${id}`, docente);
  }

  eliminar(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${id}`);
  }
}
