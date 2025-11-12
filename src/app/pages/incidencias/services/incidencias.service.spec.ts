import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { IncidenciasService } from './incidencias.service';
import { Incidencia } from '../interfaces/incidencia.inteface';

describe('IncidenciasService', () => {
  let service: IncidenciasService;
  let httpMock: HttpTestingController;

  const mockIncidencias: Incidencia[] = [
    {
      id: 1,
      title: 'Error en login',
      description: 'El usuario no puede acceder al sistema',
      priority: 'Alta',
      status: 'Pendiente',
      assignedTo: 'Soporte',
      createdAt: new Date(),
    },
    {
      id: 2,
      title: 'Falla de conexión',
      description: 'El servidor no responde',
      priority: 'Media',
      status: 'En proceso',
      assignedTo: 'Redes',
      createdAt: new Date(),
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [IncidenciasService],
    });
    service = TestBed.inject(IncidenciasService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debería crearse el servicio', () => {
    expect(service).toBeTruthy();
  });

  it('debería obtener todas las incidencias', () => {
    service.getIncidencias().subscribe((data) => {
      expect(data.length).toBe(2);
      expect(data).toEqual(mockIncidencias);
    });

    const req = httpMock.expectOne('http://localhost:3000/incidents');
    expect(req.request.method).toBe('GET');
    req.flush(mockIncidencias);
  });

  it('debería obtener una incidencia por ID', () => {
    const mock = mockIncidencias[0];
    service.getIncidenciaId(1).subscribe((data) => {
      expect(data).toEqual(mock);
    });

    const req = httpMock.expectOne('http://localhost:3000/incidents/1');
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('debería crear una nueva incidencia', () => {
    const nueva = mockIncidencias[0];

    service.createIncidencia(nueva).subscribe((data) => {
      expect(data).toEqual(nueva);
    });

    const req = httpMock.expectOne('http://localhost:3000/incidents');
    expect(req.request.method).toBe('POST');
    req.flush(nueva);
  });

  it('debería actualizar una incidencia existente', () => {
    const actualizada = { ...mockIncidencias[0], title: 'Falla' };

    service.updateIncidencia(actualizada.id, actualizada).subscribe((data) => {
      expect(data.title).toBe('Falla');
    });

    const req = httpMock.expectOne(`http://localhost:3000/incidents/${actualizada.id}`);
    expect(req.request.method).toBe('PUT');
    req.flush(actualizada);
  });

  it('debería eliminar una incidencia', () => {
  service.deleteIncidencia(1).subscribe((response) => {
    expect(response).toBeNull(); 
  });

  const req = httpMock.expectOne('http://localhost:3000/incidents/1');
  expect(req.request.method).toBe('DELETE');
  req.flush(null);
});
});
