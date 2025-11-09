// alert('hello')
const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');
function addTask(){
    if(inputBox.value === ''){
        alert('You must write something');
    }else{
        // so we create an element
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        // next we display the li inside the listcontainer
        listContainer.appendChild(li);
        // so we need to add the elment with the crossed icon
        let span = document.createElement("span");
        // we add the crossed icon the span
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = '';
    saveData();
}
// so we toggle the crossed icon and also add the classlist checked
listContainer.addEventListener("click", function(e){
    e.preventDefault();
    e.stopPropagation();
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();

    }else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
}, false);

// so now we use localstourage to retain the list so whenever you refresh your still have your data unless you delete an item.
function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();