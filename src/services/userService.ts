import { User } from "../types/user.ts";

export function add(a: number, b: number): number {
  return a + b;
}

export function isValidName(user: User): boolean {
  return user.name.trim().length > 0;
}
