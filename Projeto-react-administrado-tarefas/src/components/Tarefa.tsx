
import React from 'react';
import { useTaskContext, Task } from '../contexts/TaskContext';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

interface TarefaProps {
  task: Task;
}

const Tarefa = ({ task }: TarefaProps) => {
  const { dispatch } = useTaskContext();

  const handleToggle = () => {
    dispatch({ type: 'TOGGLE_TASK', payload: task.id });
  };

  const handleRemove = () => {
    dispatch({ type: 'REMOVE_TASK', payload: task.id });
  };

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg bg-card hover:bg-accent/50 transition-colors">
      <div className="flex items-center gap-3 flex-1">
        <Checkbox
          checked={task.completed}
          onCheckedChange={handleToggle}
          className="data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
        />
        <span
          className={`flex-1 ${
            task.completed
              ? 'line-through text-muted-foreground'
              : 'text-foreground'
          }`}
        >
          {task.text}
        </span>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleRemove}
        className="text-destructive hover:text-destructive hover:bg-destructive/10"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default Tarefa;
