import {useEffect,useState} from "react";
function App(){
  //1.Witthout Dependency Array

  //it will run at initial render
  //after every subsequent render

   /* useEffect(()=>{
    document .title="React App"
  }
)
return(
  <div>
    <h1>Hello World!</h1>
  </div>
)*/

//2.with empty dependency array


//it will run at initial render 
//after it will never  render
  
/* const[count,setCount]=useState(0);

useEffect(()=>{
    document .title="React App"
  },[])
return(
  <div>
    <h1>Hello World!</h1>
  </div>
) */

  //3.with dependency array

  //it will run at initial render
  //it we update the count,then it will render

   const[count,setCount]=useState(0);

useEffect(()=>{
    document .title="React App :"+count
  },[count])
return(
  <div>
    <h1>Count:{count}</h1>
    <button onClick={()=>setCount(count+1)}>Increment</button>

  </div>
)  

}
export default App;