import type { Model } from "../models/user-model";

export const loadUsers = async (pages: number = 1): Promise<Model> => {

  try {
    const url = `${import.meta.env.VITE_BASE_URL}/users?_page=${pages}`
    const response: Response = await fetch(url);
    const data: Model = await response.json();
    return data;

  } catch (err) {
    throw new Error('Error loading Users');

  }
}
