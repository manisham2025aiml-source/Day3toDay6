
//import { useEffect, useState } from "react";

//function Users() {
  //const [todos, setTodos] = useState([]);

  //useEffect(() => {
//    fetch("https://jsonplaceholder.typicode.com/todos")
  //    .then(response => response.json())
    //  .then(data => setTodos(data.slice(0, 20)))
      //.catch(error => console.log(error));
  //}, []);

  //return (
    //<div>
      //<h1>My Todo List</h1>
      //{todos.map(todo => (
        //<div key={todo.id}>
          //<h3>{todo.id}. {todo.title}</h3>

        //</div>
      //))}
    //</div>
  //);
//}

//export default Users;


//import { useEffect, useState } from "react";
//import axios from "axios";

//function Users() {
 // const [users, setUsers] = useState([]);

 // useEffect(() => {
   // axios.get("https://jsonplaceholder.typicode.com/users")
     // .then(response => {
     //   setUsers(response.data);
   //   })
    //  .catch(error => {
    //    console.log(error);
    //  });
 // }, []);

 // return (
  //  <div>
   //   <h1>Users</h1>
   //   {users.map(users => (
      //  <div key={users.id}>
      //    <h3>{users.id}. {users.title}</h3>

      //  </div>
    //  ))}
   // </div>
//  );
//}
import axios from axios;
function StudentCRUD(){

  //CREATE
  function addUser(){
    axios.post("https://jsonplaceholder.typicode.com/users",{
      name :"Manisha",
      email :"manishamrk2008@gmail.com"
    })
    .then(response => console.log("Added:",response.data))
    .catch(error => console.log(error));
  }
 //READ
 function getUsers(){
  axios.get("https://jsonplacehoolder.typicode.com/users")
  .then(response => console.log("Users: ", response.data))
  .catch(error => console.log(error));
}
function updateUser(){
  axios.put("https://jsonplaceholder.typicode.com/users/1",{
    name :"M.Manisha",
    email: "updated@gmail.com"
  })
  .then(response => console.log("Updated:",response.data))
  .catch(error => console.log(error));
}

//DELETE
function deleteUser(){
  axios.delete("https://jsonplaceholder.typicode.com/users/1")
  .then(response => console.log("Deleted Sucessfully"))
  .catch(error => console.log(error));
}
return (
  <div>
    <h1>Student CRUD Operations</h1>
    <button onclick ={addUser}>Add User</button>
    <button onclick ={getUsers}>Get Users</button>
    <button onclick ={updateUser}>Update User</button>
    <button onclick ={deleteUser}>Delete User</button>
  </div>
)
}
export default Users;
