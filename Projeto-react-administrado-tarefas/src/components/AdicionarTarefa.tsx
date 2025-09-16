
import React, { useState } from 'react';
import { useTaskContext } from '../contexts/TaskContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';

const AdicionarTarefa = () => {
  const [taskText, setTaskText] = useState('');
  const { dispatch } = useTaskContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskText.trim()) {
      dispatch({ type: 'ADD_TASK', payload: taskText });
      setTaskText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <Input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Crie uma nova tarefa..."
        className="flex-1"
      />
      <Button type="submit" className="px-6">
        <Plus className="w-4 h-4 mr-2" />
        Adicionar
      </Button>
    </form>
  );
};

export default AdicionarTarefa;
