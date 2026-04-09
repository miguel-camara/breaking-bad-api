import html from './render-modal.html?raw';
import './render-modal.css';
import type { User } from '../../models/user-model';
import { getUserById } from '../../use-cases/get-user-by-id';

let modal: HTMLElement;
let form: HTMLFormElement;
let loadedUser = {};


export const showModal = async (id?: string | number) => {
  modal?.classList.remove('hide-modal')


  loadedUser = {};

  if (!id) return;
  const user = await getUserById(id);
  setFormValues(user);

}

export const hideModal = () => {
  modal?.classList.add('hide-modal');
  form?.reset();

}

const setFormValues = (user: User) => {


  (form.querySelector('[name="firstName"]') as HTMLInputElement).value = user.firstName;
  (form.querySelector('[name="lastName"]') as HTMLInputElement).value = user.lastName;
  (form.querySelector('[name="balance"]') as HTMLInputElement).value = user.balance.toString();
  (form.querySelector('[name="isActive"]') as HTMLInputElement).checked = user.isActive;

  loadedUser = user;
}

export const renderModal = (element: HTMLElement, callback: any) => {


  if (modal) return;

  modal = document.createElement('div')
  modal.innerHTML = html;
  modal.className = 'modal-container hide-modal'
  form = modal.querySelector('form')!;


  modal.addEventListener('click', (e: Event) => {
    if ((e.target as HTMLElement).className === 'modal-container') {
      hideModal();
    }
  })

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    const likeUser: any = {
      ...loadedUser
    };




    for (const [key, value] of formData) {
      if (key === 'balance') {
        likeUser.balance = +value.toString();
        continue;
      }
      if (key === 'isActive') {
        likeUser.isActive = true;
        continue;
      }
      likeUser[key] = value.toString()
    }
    likeUser['isActive'] = likeUser['isActive'] ? true : false;


    await callback(likeUser)

    hideModal();

  });

  element.append(modal)

}
