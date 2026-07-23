{
let arrayBtn = document.getElementById("arrayBtn");
let stackBtn = document.getElementById("stackBtn");
let queueBtn = document.getElementById("queueBtn");


let arraySection = document.getElementById("arraySection");
let stackSection = document.getElementById("stackSection");
let queueSection = document.getElementById("queueSection");

function hideAll(){

    arraySection.style.display="none";
    stackSection.style.display="none";
    queueSection.style.display="none";

}
function setActive(button){

    arrayBtn.classList.remove("active");
    stackBtn.classList.remove("active");
    queueBtn.classList.remove("active");

    button.classList.add("active");

}

arrayBtn.addEventListener("click",function(){

    hideAll()

    arraySection.style.display="block";
    setActive(arrayBtn);

});

stackBtn.addEventListener("click",function(){

    hideAll()

    stackSection.style.display="block";
    setActive(stackBtn);
})

queueBtn.addEventListener("click",function(){
    hideAll()
    queueSection.style.display="block"
    setActive(queueBtn);
})

}