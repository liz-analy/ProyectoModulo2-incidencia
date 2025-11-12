import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Incidencia } from '../interfaces/incidencia.inteface';



@Injectable({
  providedIn: 'root'
})
export class IncidenciasService {

  private httprequest = inject(HttpClient);

  public jsonUrl: string = 'http://localhost:3000/incidents';

  getIncidencias(): Observable<Incidencia[]>{
    return this.httprequest.get<Incidencia[]>(this.jsonUrl);
  }

  getIncidenciaId(id: number): Observable<Incidencia> {
    return this.httprequest.get<Incidencia>(`${this.jsonUrl}/${id}`);
  }

  createIncidencia(data: any): Observable<any> {
  return this.httprequest.post(this.jsonUrl, data);
  }

  updateIncidencia(id: number, incidencia: Incidencia): Observable<Incidencia> {
    return this.httprequest.put<Incidencia>(`${this.jsonUrl}/${id}`, incidencia);
  }

  deleteIncidencia(id: number): Observable<void> {
    return this.httprequest.delete<void>(`${this.jsonUrl}/${id}`);
  }

}
