import { Moon } from "../icons/Moon";
import { Sun } from "../icons/Sun";

type HeaderProps = {
  tema: string;
  cambiarTema: () => void;
};

export const Header = ({ tema, cambiarTema }: HeaderProps) => {
  return (
    <header className="flex justify-between mb-8">
      <h1 className="text-white font-bold text-4xl tracking-[15px]">TODO</h1>
      <button className="pl-1.5" onClick={cambiarTema}>
        {tema === "dark" ? <Moon /> : <Sun />}
      </button>
    </header>
  );
};
