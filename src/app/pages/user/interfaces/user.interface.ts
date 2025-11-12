export interface UserResponse {
  users: User[];
}

export interface User {
  id: number;
  name: string;
  username: string;
  password: string;
  role: Role;
} 

export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER'  
}