import { localhostUserModel } from "../mappers/localhost-user-mapper";
import { userModelToLocalhost } from "../mappers/user-model-localhost";
import type { User } from "../models/user-model"

export const saveUser = async (user: User) => {

  if (!user.firstName || !user.lastName)
    throw 'First & last name are required';


  const userToSave = userModelToLocalhost(user);
  let userUpdated;


  if (user.id) {
    userUpdated = await updateUser(userToSave);
  } else {
    userUpdated = await createUser(userToSave);

  }


  return localhostUserModel(userUpdated);
}

const createUser = async (user: any) => {

  try {

    const url = `${import.meta.env.VITE_BASE_URL}/users`;
    const res = await fetch(url, {
      method: 'POST',
      body: JSON.stringify(user),
      headers: {
        'Content-Type': 'application/json'
      }
    });


    const newUser = await res.json();


    console.log({ newUser });
    return newUser;


  } catch (err) {
    throw new Error('Error en createUser');
  }
}

const updateUser = async (user: any) => {

  const url = `${import.meta.env.VITE_BASE_URL}/users/${user.id}`;
  const res = await fetch(url, {
    method: 'PATCH',
    body: JSON.stringify(user),
    headers: {
      'Content-Type': 'application/json'
    }
  });

  const updatedUser = await res.json();
  console.log({ updatedUser });

  return updatedUser;

}
