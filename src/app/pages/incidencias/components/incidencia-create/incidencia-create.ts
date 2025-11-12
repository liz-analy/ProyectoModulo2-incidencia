import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IncidenciasService } from '../../services/incidencias.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PRIORITIES, STATUSES } from '../../interfaces/incidencia.constants';

@Component({
  selector: 'app-incidencia-create',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './incidencia-create.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class IncidenciaCreate { 
  private fb = inject(FormBuilder);
  private incidenciaService = inject(IncidenciasService);
  private route = inject(Router);

  public submitError: string | null = null;
  public Form: FormGroup;
  public isSubmitting = false;
  public priorities = PRIORITIES;
  public statuses = STATUSES;


  constructor() {
    this.Form = this.fb.group({
      title: ['', Validators.required],
      description: ['', [Validators.required]],
      priority: ['media', Validators.required],
      status: ['pendiente', Validators.required],
      assignedTo: [''],
      createdAt: [new Date()]
    })
  }

  onSubmit(): void {
    if (this.Form.valid) {
      this.isSubmitting = true;
        
      this.incidenciaService
      .createIncidencia(this.Form.value)
      .subscribe({
        next: () => {
          this.route.navigate(['/incidencia']);
        },
        error: (err) => {
          this.submitError ='Error al registrar nueva incidencia';
          this.isSubmitting = false;
        }
      })
    }
  }

  onCancel() : void{
    this.route.navigate(['/incidencia']);
  }

  getErrorMessage(fieldname: string): string{
    const control = this.Form.get(fieldname);

    if (control?.hasError('required')){
      return `${fieldname} es requerido`
    }
    return ' ';
  }

  isFieldInvalid(fieldName: string): boolean{
    const control = this.Form.get(fieldName);
    return !!(control?.invalid && control?.touched);
  }
  
}