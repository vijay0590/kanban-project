import { useState ,useEffect } from "react";


function TaskModal({task,onClose,onSave}) {
    const[title,setTitle]=useState("")
    const[description,setDescription]=useState("")
    useEffect(()=>{
        if(task) {
            setTitle(task.title);
            setDescription(task.description);
        }
    },[task]);
    if (!task) return null;
    
  return (
    <div className="fixed inset-0 bg-black/50
    flex items-center justify-center p-4">
        <div className="bg-white p-6 rounded-lg w-full max-w-md mt-2 shadow-lg">
            <h2 className="text-xl font-bold mb-4">Edit Task</h2>
            <input
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            className="border p-2 w-full mb-4 rounded"
            />
              <textarea
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
            className="border p-2 w-full mb-4 rounded"
            />
            <div className="flex justify-between">
                <button onClick={()=>onSave(task.id,title,description)}
                className="bg-green-500 text-white px-4 py-2 rounded"
                    >save</button>
                <button onClick={onClose}
                className="bg-red-500 text-white px-4 py-2 rounded"
                >close</button>
            </div>
            
         
        </div>
      
    </div>
  )
}

export default TaskModal
