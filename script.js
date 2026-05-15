let notes = []

function addNote() {
    let input = document.getElementById("noteInput")
    let noteText = input.value

    if(noteText === "") return
    notes.push(noteText)
    input.value = ""
    displayNotes()
}
 
function displayNotes() {
    let list = document.getElementById("notesList")
    list.innerHTML=""
    notes.forEach((note,index) => {
        let li = document.createElement("li")

        li.innerHTML = `
        ${note}
        <button class="edit-btn" onclick="editNote(${index})">Edit</button>
        <button class="delete-btn" onClick="deleteNote(${index})">Delete</button>
        `
        list.appendChild(li)
    })
}

function deleteNote(index) {
    notes.splice(index,1)
    displayNotes()
}

function editNote(index) {
    let newNote = prompt("Edit note:",notes[index])
    notes[index]=newNote
    displayNotes()
}