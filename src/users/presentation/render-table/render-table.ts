import type { User } from '../../models/user-model'
import userStore from '../../store/user-store'
import { deleteUserById } from '../../use-cases/delete-user-by-id';
import { showModal } from '../render-modal/render-modal';
import './render-table.css'

let table: HTMLTableElement;

const createTable = (): HTMLTableElement => {
  const table = document.createElement('table');
  const tableHeaders = document.createElement('thead');

  tableHeaders.innerHTML = `
    <tr>
      <th>ID</th>
      <th>Balance</th>
      <th>FirstName</th>
      <th>LastName</th>
      <th>Active</th>
      <th>Actions</th>
    </tr>
  `;

  const tableBody = document.createElement('tbody');
  table.append(tableHeaders, tableBody);

  return table;

}

const tableSelectListener = (event: MouseEvent) => {
  const element = (event.target as HTMLElement).closest('.select-user');
  if (!element) return;

  const id = element.getAttribute('data-id');
  showModal(id!);
}

/**
 * @param {MouseEvent} event
 */
const tableDeleteListener = async (event: MouseEvent) => {
  const element = (event.target as HTMLElement).closest('.delete-user');
  if (!element) return;

  const id = element.getAttribute('data-id');
  try {
    await deleteUserById(id!);
    await userStore.reloadPage();

    document.getElementById('curren-page')!.innerText = userStore.getCurrentPage().toString();

    renderTable();

  } catch (error) {
    console.log(error);
    alert('No se pudo eliminar');
  }

}


export const renderTable = (element?: HTMLElement) => {


  const users: User[] = userStore.getUsers();

  console.log(userStore.getUsers());


  if (!table) {
    table = createTable();
    element!.append(table);

    table.addEventListener('click', tableSelectListener);
    table.addEventListener('click', tableDeleteListener);
  }

  let tableUser = '';
  users.forEach(({ id, balance, firstName, lastName, isActive }) => {
    tableUser += `
    <tr>
      <td>${id}</td>
      <td>${balance}</td>
      <td>${firstName}</td>
      <td>${lastName}</td>
      <td>${isActive}</td>
      <td>
        <a href="#/" class="select-user" data-id="${id}">Select</a>
        |
        <a href="#/" class="delete-user" data-id="${id}">Delete</a>
      </td>

    </tr>
    `
  });

  table.querySelector('tbody')!.innerHTML = tableUser;


}
