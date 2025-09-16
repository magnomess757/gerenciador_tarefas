
import React from 'react';
import { useTaskContext } from '../contexts/TaskContext';
import Tarefa from './Tarefa';

const ListaDeTarefas = () => {
  const { filteredTasks, state } = useTaskContext();

  if (filteredTasks.length === 0) {
    let emptyMessage = 'Nenhuma tarefa encontrada.';
    
    if (state.tasks.length === 0) {
      emptyMessage = 'Você ainda não tem tarefas. Crie  uma nova tarefa acima!';
    } else if (state.filter === 'completed') {
      emptyMessage = 'Nenhuma tarefa concluída.';
    } else if (state.filter === 'pending') {
      emptyMessage = 'Nenhuma tarefa pendente!';
    }

    return (
      <div className="text-center py-12 text-muted-foreground">
        <div className="text-4xl mb-4">📝</div>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {filteredTasks.map((task) => (
        <Tarefa key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListaDeTarefas;
