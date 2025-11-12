import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { Router } from '@angular/router';
import IncidenciaList from './incidencia-list';
import { IncidenciasService } from '../../services/incidencias.service';
import { AsyncPipe } from '@angular/common';

describe('IncidenciaList Component', () => {
  let component: IncidenciaList;
  let fixture: ComponentFixture<IncidenciaList>;
  let mockService: jasmine.SpyObj<IncidenciasService>;
  let mockRouter: jasmine.SpyObj<Router>;

  const mockIncidencias = [
    { id: 1, title: 'Falla A', description: 'desc', priority: 'Alta', status: 'Pendiente', assignedTo: '', createdAt: new Date() },
    { id: 2, title: 'Falla B', description: 'desc', priority: 'Media', status: 'En proceso', assignedTo: '', createdAt: new Date() },
  ];

  beforeEach(async () => {
    mockService = jasmine.createSpyObj('IncidenciasService', ['getIncidencias', 'deleteIncidencia']);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [AsyncPipe, IncidenciaList],
      providers: [
        { provide: IncidenciasService, useValue: mockService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IncidenciaList);
    component = fixture.componentInstance;
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería navegar a crear nueva incidencia', () => {
    component.onAddIncidencia();
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/incidencia/create-incidencia']);
  });

  

  it('debería manejar error al eliminar incidencia', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    mockService.deleteIncidencia.and.returnValue(throwError(() => new Error('Error delete')));

    spyOn(window, 'alert');
    component.onDeleteIncidencia(1);
    expect(window.alert).toHaveBeenCalledWith('Error al eliminar la incidencia');
  });
});
