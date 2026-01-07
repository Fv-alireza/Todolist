const inputBox = document.getElementById('new-task-input');
const listContainer = document.getElementById('task-list');
function addTask() {
    if(inputBox.value === '') {
        alert("You must write something!");}
    
    else {
        let li = document.createElement("li");//create Li element in html like <li></li>
        //li.inner html is the content inside  this element so (<li> hello </li> hello is the content here)
        li.innerHTML = inputBox.value;//inputBox.value the text that is currently types into a input field and then you put it inside the Li element
        listContainer.appendChild(li);//list container is the UL that you put Li into the Ul

        let span = document.createElement("span");//creating the delete button
        span.innerHTML = "\u00d7";//x symbol
        li.appendChild(span);//add X to <li>
    }

    inputBox.value = ""; //create the input 
    saveTasks();//save to local storage 
}

listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){//e.target the actual html element that the user clicked on it so LI ot SPAM
        e.target.classList.toggle("checked");
        saveTasks();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveTasks();
    }  
}, false);

function saveTasks(){
    localStorage.setItem("tasks", listContainer.innerHTML);
}

function showLists(){
    listContainer.innerHTML = localStorage.getItem("tasks");
}
showLists();