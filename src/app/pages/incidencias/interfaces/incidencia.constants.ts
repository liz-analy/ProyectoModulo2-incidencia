export const PRIORITIES = ['Baja', 'Media', 'Alta'] as const;
export const STATUSES = ['Pendiente', 'En proceso', 'Resuelta'] as const;

export type Priority = typeof PRIORITIES[number];
export type Status = typeof STATUSES[number];