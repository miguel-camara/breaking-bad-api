// import { BreakingBadApp } from './breakingbad/breaking-bad-app'
import Logo from './assets/Logo.png'
import './style.css'
import { UsersApp } from './users/use-cases/users-app';


document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<section >
  <div id="center">
    <img src="${Logo}" alt="Breaking Bad" class="logo" />
    <br/>
    <h2 class="quote"> --- </h2>
    <h3 class="quote"> --- </h3>
  </div>
  <button type="button" class="next">  Next Quote </button>
</section>`

const element = document.querySelectorAll('.quote');


// BreakingBadApp(element!);
UsersApp(element!);
