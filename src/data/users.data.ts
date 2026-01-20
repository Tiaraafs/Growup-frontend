// src/data/users.data.ts
import type { User } from "../models/user.model";

export let usersList: User[] = [
  {
    userId: "1",
    username: "admin",
    email: "admin@growup.id",
    password: "admin123",
    roleId: 1,
    role: { roleId: 1, name: "Admin" },
  },
  {
    userId: "2",
    username: "kader01",
    email: "kader@growup.id",
    password: "kader123",
    roleId: 2,
    role: { roleId: 2, name: "Kader" },
  },
];
