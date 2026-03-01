import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";


function Column({ title, tasks, status, onDelete, onSelect }) {
  const { setNodeRef } = useDroppable({
    id: status
  })
  return (

    <div ref={setNodeRef}
      className="bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-lg min-h-[450px] border border-gray-200 hover:shadow-xl transition"
    >
      {/* Centered Heading */}
      <div className="text-center mb-6">
        <h2 className="font-bold text-lg tracking-wide text-gray-700">
          {title}
        </h2>
        <div className="w-12 h-1 bg-indigo-400 mx-auto mt-2 rounded-full"></div>
      </div>
      {/* Tasks */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onSelect={onSelect}
          />
        ))}
      </div>

    </div>
  );
}

export default Column;
