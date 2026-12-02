const notefrom=document.getElementById("form");
const noteinput=document.getElementById("userprint");
const notelist=document.getElementById("display");
function displayNotes(){
let notes= JSON.parse(localStorage.getItem("notes")) || [];
notelist.innerHTML="";
    for (let i=0; i<notes.length; i++){
        let li=document.createElement("li");
        li.textContent=notes[i];
        let editbtn=document.createElement("button");
        editbtn.textContent= "Edit";
        editbtn.addEventListener("click", ()=>{
            noteinput.value=notes[i];
            notes=notes.filter((note,index) => index !==i);
            localStorage.setItem("notes", JSON.stringify(notes))
            displayNotes()
        })
        let deletebtn=document.createElement("button");
        deletebtn.textContent= "Delete";
        deletebtn.addEventListener("click", () =>{
            notes= notes.filter((note,index) => index !==i);
            localStorage.setItem("notes", JSON.stringify(notes));
            displayNotes()
        })
        li.appendChild(editbtn);
        li.appendChild(deletebtn);
notelist.appendChild(li)
    }
}
notefrom.addEventListener("submit", e=>{
e.preventDefault();
if(noteinput.value === ""){
    alert("Please enter a valid note");
    return;
    }
    let notes= JSON.parse(localStorage.getItem("notes")) || [];
    notes.push(noteinput.value);
    localStorage.setItem("notes", JSON.stringify(notes));
    noteinput.value="";
    displayNotes()
})
displayNotes()