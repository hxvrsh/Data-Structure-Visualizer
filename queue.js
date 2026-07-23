{
let queue=[]

let queueSection= document.getElementById("queueSection")
let queueElement = document.getElementById("queueElement")
let enqueue = document.getElementById("enqueue")
let dequeue = document.getElementById("dequeue")
let queueContainer = document.getElementById("queueContainer")

enqueue.addEventListener("click",function(){
    let value = queueElement.value
    queue.push(value)
    queueElement.value=""
    renderQueue()
})

dequeue.addEventListener("click",function(){
    if(queue.length>0){
    queue.shift()
    renderQueue()
    }
})

function renderQueue(){

    queueContainer.innerHTML = "";

    for(let i = 0; i < queue.length; i++){

        let box = document.createElement("div");
        box.className = "queueBox";

        let label = "";

        if(queue.length === 1){
            label = "Front / Rear";
            box.classList.add("frontRear");
        }
        else if(i === 0){
            label = "Front";
            box.classList.add("front");
        }
        else if(i === queue.length - 1){
            label = "Rear";
            box.classList.add("rear");
        }

        box.innerHTML = `
            ${label ? `<strong>${label}</strong><br>` : ""}
            ${queue[i]}
        `;

        queueContainer.appendChild(box);
    }
}
}