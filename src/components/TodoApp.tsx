import { useState } from "react";
import { Form } from "./Form";
import { Task } from "./Task";

export type Tarea = {
  id: string;
  tarea: string;
  completada: boolean;
};

const tareasArray: Tarea[] = [
  {
    id: "1",
    tarea: "Hacer la tarea",
    completada: false,
  },
  {
    id: "2",
    tarea: "Hacer la tarea",
    completada: false,
  },
  {
    id: "3",
    tarea: "Hacer la tarea",
    completada: true,
  },
  {
    id: "4",
    tarea: "Hacer la tarea",
    completada: false,
  },
];

type FilterState = "All" | "Active" | "Completed";

export const TodoApp = () => {
  const [filter, setFilter] = useState<FilterState>("All");
  const [tareas, setTareas] = useState(tareasArray);

  const handleFilter = (filterType: FilterState) => {
    setFilter(filterType);
  };

  const tareasFiltradas = tareas.filter((tarea) => {
    if (filter === "All") return true;
    if (filter === "Active") return !tarea.completada;
    if (filter === "Completed") return tarea.completada;
  });

  const marcarCompletada = (id: string) => {
    const nuevasTareas = tareas.map((tarea) => {
      if (tarea.id == id) {
        return {
          ...tarea,
          completada: !tarea.completada,
        };
      }
      return tarea;
    });
    setTareas(nuevasTareas);
  };

  const eliminarTarea = (id: string) => {
    const tareasNuevas = tareas.filter((tarea) => tarea.id != id);
    setTareas(tareasNuevas);
  };

  const eliminarCompletadas = () => {
    const nuevasTareas = tareas.filter((tarea) => tarea.completada == false);
    setTareas(nuevasTareas);
  };

  const tareasRestantes = tareas.filter(
    (tarea) => tarea.completada == false
  ).length;

  const añadirTarea = (nuevaTarea: Tarea) => {
    setTareas([...tareas, nuevaTarea]);
  };

  return (
    <div>
      <Form añadirTarea={añadirTarea} />
      <ul className="mt-6">
        {tareasFiltradas.map((tarea) => (
          <Task
            eliminarTarea={eliminarTarea}
            marcarCompletada={marcarCompletada}
            key={tarea.id}
            title={tarea.tarea}
            id={tarea.id}
            completada={tarea.completada}
          />
        ))}
      </ul>
      <footer className="grid grid-cols-2 md:grid-cols-3 p-4 bg-white dark:bg-[#25273c] text-[#84848b] rounded-b-md">
        <div>{tareasRestantes} items left</div>
        <div className="hidden md:flex gap-4">
          <button
            className={`${
              filter == "All" ? "text-[#3a7cfd]" : ""
            } hover:text-slate-600 dark:hover:text-amber-50 transition hover:cursor-pointer`}
            onClick={() => handleFilter("All")}
          >
            All
          </button>
          <button
            className={`${
              filter == "Active" ? "text-[#3a7cfd]" : ""
            } hover:text-slate-600 dark:hover:text-amber-50 transition hover:cursor-pointer`}
            onClick={() => handleFilter("Active")}
          >
            Active
          </button>
          <button
            className={`${
              filter == "Completed" ? "text-[#3a7cfd]" : ""
            } hover:text-slate-600 dark:hover:text-amber-50 transition hover:cursor-pointer`}
            onClick={() => handleFilter("Completed")}
          >
            Completed
          </button>
        </div>
        <button
          onClick={() => eliminarCompletadas()}
          className="justify-self-end hover:text-slate-600 dark:hover:text-amber-50 transition hover:cursor-pointer"
        >
          Clear Completed
        </button>
      </footer>

      {/* solo para mobile */}

      <div className="grid place-items-center p-4 mt-5 rounded-sm bg-white dark:bg-[#25273c]  md:hidden">
        <div className="flex gap-5 text-[#84848b]">
          <button
            className={`${
              filter == "All" ? "text-[#3a7cfd]" : ""
            } hover:text-slate-600 dark:hover:text-amber-50 transition hover:cursor-pointer text-lg`}
            onClick={() => handleFilter("All")}
          >
            All
          </button>
          <button
            className={`${
              filter == "Active" ? "text-[#3a7cfd]" : ""
            } hover:text-slate-600 dark:hover:text-amber-50 transition hover:cursor-pointer text-lg`}
            onClick={() => handleFilter("Active")}
          >
            Active
          </button>
          <button
            className={`${
              filter == "Completed" ? "text-[#3a7cfd]" : ""
            } hover:text-slate-600 dark:hover:text-amber-50 transition hover:cursor-pointer text-lg`}
            onClick={() => handleFilter("Completed")}
          >
            Completed
          </button>
        </div>
      </div>
    </div>
  );
};
