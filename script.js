// // let btn = document.getElementById("btn")
// const form = document.getElementById("form")
// const input = document.getElementById("input")
// const list = document.getElementById("list")

// form.addEventListener("submit",(event)=>{
//     event.preventDefault();

//     const text = input.value.trim();
//     if(!text){
//         alert("Please enter a task")
//         return
//     }

//     const li = document.createElement("li")
//     li.innerHTML = `<span>${text}</span> <button id="delete">Delete</button>`
//     li.style.listStyleType = "none"
//     list.appendChild(li)
//     input.value = ""
//     let delBtn = document.getElementById("delete")
//      console.log(delBtn)
//      delBtn.addEventListener("click",()=>{
//         li.remove();
//     })
// })

const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = input.value.trim();
    if (!text) {  
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    list.appendChild(li);
    input.value = "";
});



    