import { Priority, Status } from "./incidencia.constants";

export interface Incidencia {
    id: number,
    title: string,
    description: string;
    priority: Priority,
    status: Status,
    assignedTo: string,
    createdAt: Date,
}