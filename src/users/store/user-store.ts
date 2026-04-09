import { loadUsers } from "../use-cases/load-users"
import type { User } from '../models/user-model';
import { localhostUserModel } from "../mappers/localhost-user-mapper";

const state = {
  users: [] as User[],
  currenPage: 0,
  pag: 0 as number | null,
  first: 1 as number | null,
  isNext: true,
  isPrev: false
}

const loadNextPage = async () => {
  const model = await loadUsers(state.currenPage + 1);
  if (state.currenPage >= (model.pages ? model.pages : 0)) return;


  state.isPrev = true;
  state.currenPage += 1;
  state.isNext = state.currenPage >= (model.pages ? model.pages : 0)
  state.users = model.data.map(localhostUserModel);
  state.pag = model.pages;
  state.first = model.first;
}

const loadPreviousPage = async () => {
  const model = await loadUsers(state.currenPage - 1);
  if (state.currenPage <= (model.first ? model.first : 1)) return;


  state.isNext = true;
  state.currenPage -= 1;
  state.isPrev = state.currenPage <= (model.first ? model.first : 1);
  state.users = model.data.map(localhostUserModel);
  state.pag = model.pages;
  state.first = model.first;
}

const onUserChanged = (updatedUser: any) => {

  // throw new Error('No Implementado')

  let wasFound = false;

  state.users = state.users.map(user => {
    if (user.id === updatedUser.id) {
      wasFound = true;
      return updatedUser;
    }
    return user;
  });

  if (state.users.length < 10 && !wasFound) {
    state.users.push(updatedUser);
  }

}

const reloadPage = async () => {
  const users = await loadUsers(state.currenPage);
  if (users.data.length === 0) {
    await loadPreviousPage();
    return;
  }

  state.users = users.data;

  // console.log('State', state.users);

}


export default {
  loadNextPage,
  loadPreviousPage,
  onUserChanged,
  reloadPage,
  getUsers: () => [...state.users],
  getCurrentPage: () => state.currenPage,
  getIsNext: () => state.isNext,
  getIsPrev: () => state.isPrev,

};
