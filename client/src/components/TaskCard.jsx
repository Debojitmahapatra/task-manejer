import { Edit, Trash2 } from 'lucide-react';

const TaskCard = ({ task, onEdit, onDelete, isAdmin }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-lg text-gray-800 line-clamp-1">{task.title}</h3>
        <span className={`text-xs px-2 py-1 rounded-full border ${getStatusColor(task.status)} capitalize font-medium`}>
          {task.status}
        </span>
      </div>
      <p className="text-gray-500 text-sm mb-4 line-clamp-2">
        {task.description || 'No description provided.'}
      </p>
      
      <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
        <div className="text-xs text-gray-400">
          {new Date(task.createdAt).toLocaleDateString()}
          {isAdmin && task.user && (
            <span className="block mt-1 text-customPrimary font-medium">By: {task.user.name}</span>
          )}
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={() => onEdit(task)}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
