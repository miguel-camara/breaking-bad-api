import userStore from '../../store/user-store';
import { renderTable } from '../render-table/render-table';
import './render-button.css'

export const RenderButton = (element: HTMLElement) => {

  const btnPrev = document.createElement('button');
  btnPrev.innerText = ' < Prev ';
  btnPrev.style.display = 'none'

  const btnNext = document.createElement('button');
  btnNext.innerText = ' Next > ';

  const pag = document.createElement('span');
  pag.id = 'curren-page'

  element.append(btnPrev, pag, btnNext);

  pag.innerText = userStore.getCurrentPage().toString();

  btnPrev.addEventListener('click', async () => {
    await userStore.loadPreviousPage();
    pag.innerText = userStore.getCurrentPage().toString();
    renderTable(element);

    if (userStore.getIsPrev())
      btnPrev.style.display = 'none';
    btnNext.style.display = 'inline-flex';


  })

  btnNext.addEventListener('click', async () => {
    await userStore.loadNextPage();
    pag.innerText = userStore.getCurrentPage().toString();
    renderTable(element);

    if (userStore.getIsNext())
      btnNext.style.display = 'none';
    btnPrev.style.display = 'inline-flex';
  })

}
