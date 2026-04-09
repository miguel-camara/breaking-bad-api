export const deleteUserById = async (id: string | number): Promise<boolean> => {

  const url = `${import.meta.env.VITE_BASE_URL}/users/${id}`;
  const res = await fetch(url, {
    method: 'DELETE',
  });

  // const deleteResult = await res.json();
  await res.json();

  return true;

}
