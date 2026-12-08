import React, { createContext, useContext, useState } from 'react';

export type Tarea = {
  id: number;
  texto: string;
  completada: boolean;
};

type TareasContexto = {
  tareas: Tarea[];
  setTareas: React.Dispatch<React.SetStateAction<Tarea[]>>;
};

const TareasContext = createContext<TareasContexto | null>(null);

export function TareasProvider({ children }: { children: React.ReactNode }) {
  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, texto: 'Configurar Expo Router con Stack', completada: true },
    { id: 2, texto: 'Compartir estado con Context API', completada: false },
  ]);

  return (
    <TareasContext.Provider value={{ tareas, setTareas }}>
      {children}
    </TareasContext.Provider>
  );
}

export function useTareas() {
  const valor = useContext(TareasContext);
  if (!valor) throw new Error('Falta el proveedor de tareas');
  return valor;
}
