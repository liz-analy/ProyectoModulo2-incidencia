import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { IncidenciasService } from '../../services/incidencias.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Incidencia } from '../../interfaces/incidencia.inteface';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-incidencia-list',
  imports: [AsyncPipe],
  templateUrl: './incidencia-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class IncidenciaList {
  private incidenciaService = inject(IncidenciasService);
  private router = inject(Router);

  public incidencias$: Observable<Incidencia[]> = this.incidenciaService.getIncidencias();
  public isDeleting = signal<number | null>(null);

  onAddIncidencia(): void{
    this.router.navigate(['/incidencia/create-incidencia']);
  }

   onEditIncidencia(id: number): void {
    this.router.navigate(['/incidencia', id]);
  }

  onDeleteIncidencia(id: number): void {
    if (confirm('¿Está seguro que desea la incidencia?')) {
      this.isDeleting.set(id);

      this.incidenciaService.deleteIncidencia(id).subscribe({
        next: () => {
          // Reload users list
          this.incidencias$ = this.incidenciaService.getIncidencias();
          this.isDeleting.set(null);
        },
        error: (error) => {
          console.error('Error deleting incidence:', error);
          this.isDeleting.set(null);
          alert('Error al eliminar la incidencia');
        }
      });
    }
  }
 }
