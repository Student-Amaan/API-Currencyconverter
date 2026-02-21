const base_Url = "https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");

let btn = document.querySelector('#btn')

const fromCurr = document.querySelector('.from #from')
const toCurr = document.querySelector('.to #to')

for (let select of dropdowns) {
  for (currCode in CurrApi) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = true;
    } else if (select.name === "to" && currCode === "PKR") {
      newOption.selected = true;
    }
    select.append(newOption);
  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateFlag = (element) => {
  let currCode = element.value
//   console.log(currCode)
  let countryCode = CurrApi[currCode]
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
//   console.log(newSrc)
  let img = element.parentElement.querySelector('img')
//   console.log(img)
  img.src = newSrc;
};

btn.addEventListener('click', async (evt)=>{
    evt.preventDefault();
    let amount = document.querySelector('.amount input')
    let amtVal = amount.value;
    if(amtVal === '' || amtVal < 1 ){
        amtVal = 1;
        amount.value = '1'
    }

    const URL = `${base_Url}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL)
    console.log(response)
    let data = await response.json()
    let rate = data[toCurr.value.toLowerCase()]
    console.log(rate)
})
