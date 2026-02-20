const base_Url = "https://latest.currency-api.pages.dev/v1/currencies/eur.json";

const dropdowns = document.querySelectorAll(".dropdown select");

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
