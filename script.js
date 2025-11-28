

const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

  // for (code in countryList){
  //   console.log(code,countryList[code]);
  // }

  const dropdowns=document.querySelectorAll(".dropdown select");
  const btn =document.querySelector("button");
  const amount=document.querySelector(".amount input");
  const fromCurr=document.querySelector(".from select");
  const toCurr=document.querySelector(".to select");
  let msg=document.querySelector(".msg");

  for(let select of dropdowns){
    for(curCode in countryList){
      let newOption=document.createElement("option");
      newOption.innerText=curCode;
      newOption.value=curCode;
     
      if(select.name==="from"&&curCode==="USD"){
        newOption.selected="select";
      }else if(select.name==="to"&&curCode==="INR"){
        newOption.selected="select";
      }
       select.append(newOption);
    }
    select.addEventListener("change",(e)=>{
      updateFlag(e.target);
    })
  }

  const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src=newSrc;
  }
  const updateCurrency=async()=>{
    amtVal=amount.value;
    if(amtVal===" "&&amtVal<0){
      amtVal=1;
    }
    const url=`${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response=await fetch(url);
    let data=await response.json();
   
    let  rateOptions=data[fromCurr.value.toLowerCase()];
    let rate=rateOptions[toCurr.value.toLowerCase()];
    
    let newAmount=amtVal*rate;
    msg.textContent=`${amtVal} ${fromCurr.value} = ${newAmount} ${toCurr.value}`;

  }

  btn.addEventListener("click",(e)=>{
    e.preventDefault();
    updateCurrency();

  })

  window.addEventListener("load",()=>{
     updateCurrency();

  })