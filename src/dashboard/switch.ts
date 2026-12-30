//Replicant
const switchMsgRep = nodecg.Replicant<String>("switchMsg");

//ButtonElement
const parentElm = document.querySelector<HTMLElement>("#msg-btn")!;

if(parentElm.childElementCount > 0){
    parentElm.addEventListener("click", (e)=>{
        if(e.target instanceof HTMLButtonElement){
            switchMsgRep.value = e.target.innerText
        }
    })
}