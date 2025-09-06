import { useState } from 'react'

import './App.css'
import { Button } from './components/ui/button';
import {Input} from './components/ui/input'

interface Tasks {
  task:string;
  State:boolean;
}


function App() {
  const [task,setTask] = useState("");
  const [TasksArray, setTaskArray] = useState<Tasks[]>([{task: "Przykladowe zadanie", State: false}]);
  
   onsubmit=(event:SubmitEvent)=>{
    event.preventDefault();
    const newTask:Tasks = {task: task, State: false};
    setTaskArray([...TasksArray, newTask]);
    setTask("");
  }

  const delateTask = (index:number) => {
    const newTaskTable:Tasks[] = [...TasksArray];
    newTaskTable.splice(index, 1);
    setTaskArray(newTaskTable);
  } 

  const changeStateTask = (index: number) => {
    const newTaskTable: Tasks[] = [...TasksArray];
    if(newTaskTable[index].State == true){
      newTaskTable[index].State = false;
    }else{
      newTaskTable[index].State = true;
    }

    setTaskArray([...newTaskTable]);
  };


  return (
 <div className='bg-gray-800 text-white h-dvh p-10 justify-center items-center flex-col  '>
    <form className='border w-[50%] h-auto p-15 justify-center flex-col rounded-2xl my-[50px]' > 
    <p>Task: </p>
      <Input type="text" 
        onChange={(e)=>{setTask(e.target.value)}}
        value={task}
        placeholder='wpisz tutaj swojego taska'
      />
      <input type="submit" className='border px-[10px] py-[5px] rounded-2xl mt-10' value="Dodaj" />  
</form>
<ul className='space-y-3 '>
  {  TasksArray.map((tasks, index) => (
    tasks.State?(
          <li className='bg-green-600 w-[30%] p-5 rounded-2xl' key={index}> {tasks.task}
    <Button className = 'mx-5  hover:bg-black/5 hover:border' onClick = {() =>{delateTask(index)}} >Usun taska</Button>
    <Button className = 'hover:bg-black/5 hover:border' onClick = {() =>{changeStateTask(index)}}>Zrobiony ?</Button>
    </li>

    ):
    <li className='bg-black/25 w-[30%] p-5 rounded-2xl' key={index}> {tasks.task}
    <Button className = 'mx-5  hover:bg-black/5 hover:border' onClick = {() =>{delateTask(index)}} >Usun taska</Button>
    <Button className = 'hover:bg-black/5 hover:border' onClick = {() =>{changeStateTask(index)}}>Zrobiony ?</Button>
    </li>
  ))

  }
</ul>

</div>
  )
}

export default App;
