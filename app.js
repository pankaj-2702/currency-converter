
const dropdowns=document.querySelectorAll(".option-box select");
// const select = document.querySelectorAll("select")
const fromFlag=document.querySelectorAll("#from-flag");
const toFlag=document.querySelectorAll("#to-flag")
const btn=document.querySelector("button");
let result= document.querySelector(".result");
const icon= document.querySelector("i");

const BASE_URL= "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";
 
for( let sel of dropdowns ){
  

 for( let crrCode in countryList){
  
    let newOption =document.createElement("option");
    newOption.innerText=crrCode;
    newOption.value=crrCode;
    if(sel.name==="from" && crrCode==="USD"){
      newOption.selected="selected";
    } else if(sel.name==="to" && crrCode==="INR"){
      newOption.selected="selected";
    }
    sel.append(newOption);
 }
   sel.addEventListener("change", (evt)=>{
   
    updateFlag(evt.target);
   })
  }
 

  const updateFlag=(evt)=>{
    
    let flagCode=countryList[evt.value];
     let img=evt.parentElement.querySelector("img");
      img.src=`https://flagsapi.com/${flagCode}/flat/64.png`;
    
  }

 const updateCurr= async()=>{
    const screen=document.querySelector("input");
    
   let amtVal=screen.value;
   if( amtVal<0){
    amtVal=0;
    screen.value=0;
   }
    let fromCode= document.querySelector(".from select").value;
     let toCode= document.querySelector(".to select").value;
     const URL= `${BASE_URL}${fromCode.toLowerCase()}.json`;
     
     let response =await fetch(URL);
     let data = await response.json();
     let rate = data[fromCode.toLowerCase()][toCode.toLowerCase()];
 
     let netValue= rate*amtVal;
    result.innerText=`${amtVal} ${fromCode} = ${netValue.toFixed(2)} ${toCode}`;
    
 }
 btn.addEventListener("click",(evt)=>{
  evt.preventDefault();
  updateCurr();
 })
 
icon.addEventListener("click",()=>{
  let fromCode= document.querySelector(".from select").value;
     let toCode= document.querySelector(".to select").value;
     switchFlag(fromCode,toCode);
    
})

const switchFlag=(fromCode,toCode)=>{
  
  for(sel of dropdowns){
      if(sel.name==="from"){
      sel.value=toCode;
     
    } else if(sel.name==="to"){
      sel.value=fromCode;
    }
     updateFlag(sel);
    //  console.log(sel);
  }
}
document.querySelector("input").addEventListener("input", updateCurr);
