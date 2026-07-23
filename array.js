{
let arr= [];
let inputbox = document.getElementById("arrayElement");
let pushButton = document.getElementById("Push");
let popButton = document.getElementById("Pop");
let container = document.getElementById("arrayContainer");
let postArrContainer = document.getElementById("postArrContainer")
let insertButton = document.getElementById("Insert")
let insertElement = document.getElementById("insertElement")
let insertIndex = document.getElementById("insertIndex")
let updateButton = document.getElementById("Update")
let updateElement = document.getElementById("updateElement")
let updateIndex = document.getElementById("updateIndex")
let deleteIndex = document.getElementById("deleteIndex")
let deleteButton = document.getElementById("Delete")
let searchElement = document.getElementById("searchElement")
let searchButton= document.getElementById("Search")
let highlightedIndex = -1
let clearButton = document.getElementById("Clear")


function insert(value){
    arr.push(value);
    renderArray();

    if (arr.length > 0){
        postArrContainer.style.display = "block";
    }
}
function pop(){
    arr.pop();
    renderArray();
}

pushButton.addEventListener("click",function(){
    let value=inputbox.value;
    insert(value);
    inputbox.value="";
});

popButton.addEventListener("click", function(){
    pop();
});


insertButton.addEventListener("click", function(){
    let index=insertIndex.value
    let value= insertElement.value

    arr.splice(index,0,value)

    renderArray();

    insertElement.value=""
    insertIndex.value=""
})

updateButton.addEventListener("click",function(){
    let index=updateIndex.value
    let value= updateElement.value

    arr[index]=value

    renderArray();

    updateElement.value=""
    updateIndex.value=""
})

deleteButton.addEventListener("click",function(){
    let index=deleteIndex.value

    arr.splice(index,1)

    renderArray();

    deleteIndex.value=""
})

searchButton.addEventListener("click",function(){
    let element=searchElement.value

    for(let i=0;i<arr.length;i++){
        if(arr[i] == element){
            highlightedIndex = i
            renderArray()

            return;
        }
    }
    alert("Element not present")
    element=""
})

clearButton.addEventListener("click",function(){
    highlightedIndex= -1
    renderArray()
})

function renderArray(){
    container.innerHTML="";

    for(let i=0;i<arr.length;i++){

        let box=document.createElement("div");

        box.innerHTML = `
        Index: ${i}<br>
        Value: ${arr[i]}
        `;

        box.className = "arrayBox"

        if (i == highlightedIndex){
            box.classList.add("highlight")
        }

        container.appendChild(box);
    }
}

}