import { useState } from "react";
import type { Tarea } from "./TodoApp";

type FormProps = {
  añadirTarea: (nuevaTarea: Tarea) => void;
};

export const Form = ({ añadirTarea }: FormProps) => {
  const [tarea, setTarea] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nuevaTarea = {
      id: crypto.randomUUID(),
      tarea: tarea,
      completada: false,
    };
    if (tarea != "") añadirTarea(nuevaTarea);
    setTarea("");
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="flex w-full bg-white dark:bg-[#25273c] p-5 rounded-md">
        <div className="h-6 w-6 rounded-full border border-white dark:border-[#393A4B]"></div>
        <input
          onChange={(e) => setTarea(e.target.value)}
          value={tarea}
          type="text"
          placeholder="Create a new todo..."
          className="placeholder:text-[#84848b] md:placeholder:text-lg md:text-lg text-[#494c6b] flex-[1_0] pl-4 focus:outline-none dark:text-white"
        />
      </div>
    </form>
  );
};
