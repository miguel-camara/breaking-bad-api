import { type User } from '../models/user-model';

export const localhostUserModel = (localhostUser: any) => {
  const {
    id,
    isActive,
    balance,
    avatar,
    first_name,
    last_name,
    gender
  } = localhostUser;

  const user: User = {
    id,
    isActive,
    balance,
    avatar,
    firstName: first_name,
    lastName: last_name,
    gender
  }

  return user;
}
