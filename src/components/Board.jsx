import { useContext, useState } from "react";
import { TaskContext } from "../TaskContext";
import Column from "./Column";
import TaskModal from "./TaskModal";
import { DndContext, DragOverlay } from "@dnd-kit/core";


function Board() {
    const { tasks, setTasks } = useContext(TaskContext)
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [selectedTask, setSelectedTask] = useState(null);
    const [activeTask, setActiveTask] = useState(null)
    //tasks
    const addTask = () => {
        if (!title) return;
        const newTask = {
            id: Date.now(),
            title,
            description,
            status: "todo"
        };
        setTasks([...tasks, newTask]);
        setTitle("");
        setDescription("");
    }
    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));

    };

    const saveTask = (id, newTitle, newDescription) => {
        setTasks(
            tasks.map(task =>
                task.id === id
                    ? { ...task, title: newTitle, description: newDescription }
                    : task
            )
        );
        setSelectedTask(null);
    };
    const handleDragStart = (event) => {
        const { active } = event;

        const draggedTask = tasks.find(
            (task) => task.id === active.id
        );

        setActiveTask(draggedTask);
    };
    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (!over) {
            setActiveTask(null);
            return;
        }

        const taskId = active.id;
        const newStatus = over.id;

        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === taskId
                    ? { ...task, status: newStatus }
                    : task
            )
        );

        setActiveTask(null);
    };


    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100 p-8">

            <h1 className="text-2xl font-bold text-center mb-6">KANBAN BOARD</h1>
            <div className="flex flec-col md:flex-row items-center
            gap-4 justify-center mb-8">
                <input
                    type="text"
                    placeholder="Enter Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border p-2 rounded w-64
                focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input
                    type="text"
                    placeholder="Enter Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="border p-2 rounded w-72  
                 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button className="bg-blue-600 text-white px-6 py-2
                rounded hover:bg-blue-700 transition"
                    onClick={addTask}> Add Task</button>
            </div>
            <DndContext
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}>
                <p className="text-center text-sm text-gray-500 mb-6">
                    Drag tasks using the handle and drop into another column
                </p>
                <div className="grid grid-cols-3 gap-4 ">

                    <Column
                        title="To Do"
                        status="todo"
                        tasks={tasks.filter((task) => task.status === "todo")}
                        onDelete={deleteTask}
                        onSelect={setSelectedTask}
                    />
                    <Column
                        title="In Progress"
                        status="inprogress"
                        tasks={tasks.filter((task) => task.status === "inprogress")}
                        onDelete={deleteTask}
                        onSelect={setSelectedTask}
                    />
                    <Column
                        title="Done"
                        status="done"
                        tasks={tasks.filter((task) => task.status === "done")}
                        onDelete={deleteTask}
                        onSelect={setSelectedTask}
                    />
                </div>
                <DragOverlay>
                    {activeTask ? (
                        <div className="bg-gray-100 p-3 rounded-lg shadow-lg">
                            <h3 className="font-medium">{activeTask.title}</h3>
                            <p className="text-sm text-gray-600">
                                {activeTask.description}
                            </p>
                        </div>
                    ) : null}
                </DragOverlay>
            </DndContext>
            <TaskModal
                task={selectedTask}
                onClose={() => setSelectedTask(null)}
                onSave={saveTask}
            />
        </div>

    )
}




export default Board;