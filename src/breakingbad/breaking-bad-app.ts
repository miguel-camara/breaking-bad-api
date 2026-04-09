interface Quote {
  author: string;
  quote: string;
}

const fetchQuote = async (): Promise<Quote> => {
  try {
    const response: Response = await fetch('https://api.breakingbadquotes.xyz/v1/quotes');
    const data: Quote[] = await response.json();

    return data[0];

  } catch (err) {
    throw new Error('Error fetch data');
  }
}

export const BreakingBadApp = async (element: NodeListOf<Element>) => {

  setActive(false, element);

  document.getElementsByClassName('next')[0].addEventListener('click', async () => {

    setActive(false, element);
    setActive(true, element);
  })

  setActive(true, element);
}


const setActive = async (isActive: boolean, element: NodeListOf<Element>): Promise<void> => {

  const btn = document.getElementsByClassName('next')[0] as HTMLButtonElement;

  if (isActive) {
    const { quote, author } = await fetchQuote();
    element[0].innerHTML = quote;
    element[1].innerHTML = author;
    btn.style.display = 'inline-flex';
  } else {
    element[0].innerHTML = 'Loading...';
    element[1].innerHTML = '';
    btn.style.display = 'none';
  }
}
