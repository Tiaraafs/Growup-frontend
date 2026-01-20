// src/models/user.model.ts
export interface Role {
  roleId: number;
  name: string;
}

export interface User {
  userId: string;
  username: string;
  email: string;
  password: string;
  roleId: number;
  role?: Role;
}
