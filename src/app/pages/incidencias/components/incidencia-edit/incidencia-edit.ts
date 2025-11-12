import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IncidenciasService } from '../../services/incidencias.service';
import { ActivatedRoute, Router } from '@angular/router';
import { PRIORITIES, STATUSES } from '../../interfaces/incidencia.constants';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-incidencia-edit',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './incidencia-edit.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class IncidenciaEdit implements OnInit {
  
  private fb = inject(FormBuilder);
  private incidenciaService = inject(IncidenciasService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  

  public submitError: string | null = null;
  public Form: FormGroup;
  public isSubmitting = false;
  public isLoading = true;
  public incidenciaId: number = 0;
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
  ngOnInit(): void {
    this.incidenciaId = Number(this.route.snapshot.paramMap.get('id'));

    if (this.incidenciaId) {
      this.loadUser();
    }
  }
  loadUser(): void {
    this.incidenciaService
    .getIncidenciaId(this.incidenciaId)
    .subscribe({
      next: (incidencia) => {
        if (incidencia) {
          this.Form.patchValue(incidencia);
        } else {
          this.router.navigate(['/incidenia']);
        }
      },
      error: () => {
          this.submitError ='Error al cargar incidencia';
          this.isSubmitting = false;
        }
    });
  }

  onSubmit(): void {
    if (this.Form.valid) {
      this.isSubmitting = true;
        
      this.incidenciaService
      .updateIncidencia(this.incidenciaId, this.Form.value)
      .subscribe({
        next: () => {
          this.router.navigate(['/incidencia']);
        },
        error: (err) => {
          this.submitError ='Error al actualizar incidencia';
          this.isSubmitting = false;
        }
      });
    } else {
      Object.keys(this.Form.controls).forEach(key => {
        this.Form.get(key)?.markAsTouched();
      });
    }
  }

  onCancel() : void{
    this.router.navigate(['/incidencia']);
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
