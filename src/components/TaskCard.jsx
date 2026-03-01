import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";



function TaskCard({ task, onDelete, onSelect }) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: task.id
    });
    const style = {
        transform: CSS.Translate.toString(transform),
    };
    return (
        <div
            ref={setNodeRef}
            style={style}
            onClick={() => onSelect(task)}
            className="bg-white p-4 rounded-xl shadow-md 
            hover:shadow-xl transition transform 
            hover:-translate-y-1 cursor-default">
            <div {...listeners} {...attributes} 
            className="cursor-grab text-gray-600 mb-2">
                ⋮⋮
            </div>
            <h3 className="font-medium">
                {task.title}
            </h3>
            <p className="text-sm text-gray-600">
                {task.description}
            </p>
            <button className="bg-red-500 text-white hover:bg-red-600 
            text-xs px-2 py-1 rounded"

                onClick={(e) => {
                    e.stopPropagation()
                    onDelete(task.id)
                }}>
                Delete
            </button>

        </div>
    )
}


export default TaskCard;
