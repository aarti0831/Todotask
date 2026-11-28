const todoForm = document.getElementById('todoform');

const todosContainer = document.getElementById('todoContainer');

const todosItemControl = document.getElementById('todoItemControl');

const update = document.getElementById('updateTodoBtn')

const addTODOBTN = document.getElementById('addTodoBtn');

let todosArr = [
    {
        todoId: 1,
        todoItem: "Java"
    },
    {
        todoId: 2,
        todoItem: "Python"
    },
    {
        todoId: 3,
        todoItem: "CSS"
    },
    {
        todoId: 4,
        todoItem: "HTML"
    },
    {
        todoId: 5,
        todoItem: "JS"
    },
    {
        todoId: 6,
        todoItem: "TS"
    }


];

function createList(arr) {

    let result = '';

    arr.forEach((ele) => {

        result += `
        <li class="list-group-item d-flex justify-content-between align-items-center todo-item" id="${ele.todoId}">

            <strong>${ele.todoItem}</strong>

            <div>
                <button onclick="onEdit(this)" data-id="${ele.todoId}" class="btn btn-lg btn-outline-info">Edit</button>

                <button onclick="onRemove(this)" data-id="${ele.todoId}" class="btn btn-lg btn-outline-danger">Remove</button>
            </div>

        </li>`;
    });

    todosContainer.innerHTML = result;
}

createList(todosArr);

function onTodoAdd(eve) {

    eve.preventDefault();

    let todoObj = {
        todoItem: todosItemControl.value
    };

    todosArr.push(todoObj);

    createList(todosArr);

    todoForm.reset();

    console.log(todosArr);
}

todoForm.addEventListener('submit', onTodoAdd);

//edit 
function onEdit(ele){
    let EDIT_ID = ele.getAttribute('data-id')

    let EDIT_OBJ = todosArr.find(todo=>{
        return todo.todoId == EDIT_ID
    })
    todosItemControl.value = EDIT_OBJ.todoItem;

    todoForm.setAttribute('edit-id',EDIT_ID)
    // addTODOBTN.classList.add.remove('d-none')
    // addTaskTitle.innerText='update a task'
    addTODOBTN.classList.add('d-none');

    update.classList.remove('d-none');
}

//update
function onTodoUpdate(){

    let UPDATE_ID = todoForm.getAttribute('edit-id');
    let updatedTodo = {
        todoItem : todosItemControl.value,
        todoId : UPDATE_ID
    }

    let getIndex = todosArr.findIndex(t => {
        return t.todoId == updatedTodo.todoId
    }) 

    todosArr[getIndex] = updatedTodo;

    createList(todosArr);

}

update.addEventListener('click', onTodoUpdate);

//remove
function onRemove(ele){
    let getConfirm = confirm('Are you sure?')
    
    if(getConfirm){
        let REMOVE_ID = ele.dataset.id;
        let removeIndex = todosArr.findIndex(t => t.todoId == REMOVE_ID)
        todosArr.splice(removeIndex,1)

        let li=document.getElementById(REMOVE_ID)
        li.remove()
    }
}



