
import React from 'react';
import { TaskProvider } from '../contexts/TaskContext';
import AdicionarTarefa from './AdicionarTarefa';
import FiltroTarefas from './FiltroTarefas';
import ListaDeTarefas from './ListaDeTarefas';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const GerenciadorTarefas = () => {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-950 to-gray-950 p-4">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-primary">
                📋 Gerenciador de Tarefas
              </CardTitle>
              <CardDescription className="text-lg">
                Organize suas tarefas de forma simples e eficiente
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <AdicionarTarefa />
              <FiltroTarefas />
              <ListaDeTarefas />
            </CardContent>
          </Card>
        </div>
      </div>
    </TaskProvider>
  );
};

export default GerenciadorTarefas;
