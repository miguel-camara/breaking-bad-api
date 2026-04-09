import type { User } from '../models/user-model';

export const userModelToLocalhost = (user: User) => {

  const {
    avatar,
    balance,
    firstName,
    gender,
    id,
    isActive,
    lastName,
  } = user;


  return {
    avatar,
    balance,
    first_name: firstName,
    gender,
    id,
    isActive,
    last_name: lastName,
  }

}
