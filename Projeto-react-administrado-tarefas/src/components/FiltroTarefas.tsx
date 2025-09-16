
import React from 'react';
import { useTaskContext, FilterType } from '../contexts/TaskContext';
import { Button } from '@/components/ui/button';
import { List, Check, Filter } from 'lucide-react';

const FiltroTarefas = () => {
  const { state, dispatch } = useTaskContext();

  const filters: { key: FilterType; label: string; icon: React.ReactNode }[] = [
    { key: 'all', label: 'Todas', icon: <List className="w-4 h-4" /> },
    { key: 'pending', label: 'Pendentes', icon: <Filter className="w-4 h-4" /> },
    { key: 'completed', label: 'Concluídas', icon: <Check className="w-4 h-4" /> },
  ];

  const handleFilterChange = (filter: FilterType) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  };

  const getTaskCount = (filter: FilterType) => {
    switch (filter) {
      case 'completed':
        return state.tasks.filter(task => task.completed).length;
      case 'pending':
        return state.tasks.filter(task => !task.completed).length;
      default:
        return state.tasks.length;
    }
  };

  return (
    <div className="flex gap-2 mb-6 flex-wrap">
      {filters.map(({ key, label, icon }) => (
        <Button
          key={key}
          variant={state.filter === key ? 'default' : 'outline'}
          onClick={() => handleFilterChange(key)}
          className="flex items-center gap-2"
        >
          {icon}
          {label}
          <span className="bg-muted text-muted-foreground px-2 py-1 rounded-full text-xs ml-1">
            {getTaskCount(key)}
          </span>
        </Button>
      ))}
    </div>
  );
};

export default FiltroTarefas;
