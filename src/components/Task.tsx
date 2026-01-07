import { Check } from "../icons/Check";
import { Delete } from "../icons/Delete";

type taskProps = {
  id: string;
  title: string;
  completada: boolean;
  marcarCompletada: (id: string) => void;
  eliminarTarea: (id: string) => void;
};

export const Task = ({
  id,
  marcarCompletada,
  title,
  completada,
  eliminarTarea,
}: taskProps) => {
  return (
    <li className="relative group flex items-center gap-4 w-full bg-white dark:bg-[#25273c] p-5 first:rounded-t-md dark:border-b-[#393A4B] border-b-[#d9d9e9] border-b">
      {completada ? (
        <button
          onClick={() => marcarCompletada(id)}
          className="h-6 w-6 rounded-full flex items-center justify-center bg-[linear-gradient(hsl(192,100%,67%),hsl(280,87%,65%))] "
        >
          <Check />
        </button>
      ) : (
        <button
          onClick={() => marcarCompletada(id)}
          className="h-6 w-6 rounded-full border border-[#393A4B] hover:border-[#741979] transition duration-300"
        ></button>
      )}

      <p className="dark:text-white text-[#494c6b] md:text-lg flex-[1_0] break-all mr-8">
        {title}
      </p>

      <button
        onClick={() => eliminarTarea(id)}
        className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      >
        <Delete />
      </button>
    </li>
  );
};
