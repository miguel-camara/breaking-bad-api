import { showModal } from '../render-modal/render-modal';
import './render-add-button.css'

export const renderAddButton = (element: HTMLElement) => {

  const fabButton = document.createElement('button');
  fabButton.innerText = '+';
  fabButton.classList.add('fabButton');

  fabButton.addEventListener('click', () => {
    showModal();
  })

  element.append(fabButton);

}
