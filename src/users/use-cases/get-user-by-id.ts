import { localhostUserModel } from '../mappers/localhost-user-mapper';
import type { User } from '../models/user-model';

export const getUserById = async (id: string | number): Promise<User> => {

  const url = `${import.meta.env.VITE_BASE_URL}/users/${id}`;
  const res = await fetch(url);
  const data = await res.json();

  const user: User = localhostUserModel(data);

  return user;
}
