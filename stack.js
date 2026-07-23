{
let stack = []

let stackSection = document.getElementById("stackSection");
let container = document.getElementById("stackContainer")
let stackElement = document.getElementById("stackElement")
let pushButton = document.getElementById("stackPush")
let popButton = document.getElementById("stackPop")
 

pushButton.addEventListener("click",function(){
    let value = stackElement.value
    stack.push(value)
    stackElement.value=""
    renderStack()
})
popButton.addEventListener("click",function(){
    stack.pop()
    stackElement.value=""
    renderStack()

})

function renderStack(){
    container.innerHTML="";

    for(let i=stack.length-1;i>=0;i--){

        let box=document.createElement("div");

        box.innerHTML = `
        value:${stack[i]}
        `;

        box.className="stackBox";
        if(i == stack.length-1){
            box.classList.add("top");
        }

        container.appendChild(box);
    }
}

}