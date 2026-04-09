import type { User } from "../models/user-model";
import { renderAddButton } from "../presentation/render-add-button/render-add-button";
import { RenderButton } from "../presentation/render-button/render-button";
import { renderModal } from "../presentation/render-modal/render-modal";
import { renderTable } from '../presentation/render-table/render-table';
import userStore from "../store/user-store";
import { saveUser } from "./save-user";

export const UsersApp = async (element: NodeListOf<Element>) => {
  // setActive(false, element);
  element[0].innerHTML = 'Loading UserApp...';
  await userStore.loadNextPage();

  element[0].innerHTML = '';
  element[1].innerHTML = '';
  const btn = document.getElementsByClassName('next')[0] as HTMLButtonElement;
  btn.style.display = 'none';

  renderTable(element[0] as HTMLElement);
  RenderButton(element[0] as HTMLElement);
  renderAddButton(element[0] as HTMLElement);
  renderModal(element[0] as HTMLElement, async (userLike: User) => {
    const user = await saveUser(userLike);

    console.log('Select User ', user);

    userStore.onUserChanged(user);
    renderTable();

  });

}


