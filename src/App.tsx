import { useState } from "react";
import { Header } from "./components/Header";
import { TodoApp } from "./components/TodoApp";

function App() {
  const [tema, setTema] = useState<"light" | "dark">(() => {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    return prefersDark ? "dark" : "light";
  });

  const cambiarTema = () => {
    if (tema == "dark") setTema("light");
    else setTema("dark");
  };

  return (
    <div
      className={`${
        tema == "dark" ? "dark" : ""
      }  w-full h-dvh relative dark:bg-[#161722] bg-[url(./images/bg-mobile-light.jpg)] xl:bg-[url(./images/bg-desktop-light.jpg)] dark:bg-[url(./images/bg-mobile-dark.jpg)] dark:xl:bg-[url(./images/bg-desktop-dark.jpg)] bg-no-repeat bg-contain flex justify-center pt-16`}
    >
      <div className="w-full max-w-137.5 m-4 md:m-0">
        <Header tema={tema} cambiarTema={cambiarTema} />
        <TodoApp />
      </div>
    </div>
  );
}

export default App;
