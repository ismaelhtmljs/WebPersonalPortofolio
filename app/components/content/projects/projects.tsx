"use client";
import MemoBox from "@/public/memobox.png";
import Image from "next/image";
import ProjectIXD from "@/public/ProjectIDX.png";
import Abstract from "@/public/abstract.png";
import Astro from "@/public/Astro.png";
import PortofolioAntiguo from "@/public/portofolioAntiguo.png";
import Militar from "@/public/Militar.png";
import Pyshell from "@/public/pyshell.png";
import DebugCsharp from "@/public/DebugCsharp.png";
import DebugCplusplus from "@/public/DebugC++.png";
import "./projects.css";

export default function PROJECTS() {
  const openLink = (src: string) => {
    window.open(src, "_blank");
  };

  return (
    <div className="p-5 mt-5 page-fade">
      <div className="flex flex-col items-center gap-3 justify-center">
        <div>
          <p className="font-bold text-[30px] tracking-wide text-center">
            Past Projects Experience
          </p>
        </div>
        <div>
          <p className="text-base font-normal text-[20px] text-[#C4B5FD] text-center">
            Explora los proyectos que he desarrollado hasta ahora.
          </p>
        </div>
      </div>
      {/*  */}
      <div className="p-5">
        <div className="grid grid-cols-2 gap-5 max-w-5xl mx-auto GridProjectsResponsive">
          <div className="p-5 bg-[#1E293B] rounded-2xl border border-slate-700/60 flex flex-col gap-5 h-fit">
            <div className="flex justify-center">
              <Image
                src={MemoBox}
                alt=""
                width={500}
                height={300}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="text-center">
              <p>Memobox</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <div>
                <p>
                  Aplicación web para crear, editar y organizar notas y tareas,
                  con almacenamiento local para mantener tus datos guardados en
                  el navegador.
                </p>
              </div>
              <div className="flex justify-center">
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                  onClick={() => openLink("https://memobox-beta.vercel.app/")}
                >
                  <p className="flex items-center gap-2">
                    Memobox
                    <span>↗</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/*  */}
          <div className="p-5 bg-[#1E293B] rounded-2xl border border-slate-700/60 flex flex-col gap-5 h-fit">
            <div className="flex justify-center">
              <Image
                src={ProjectIXD}
                alt=""
                width={500}
                height={300}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="text-center">
              <p>Project-IDX</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <div>
                <p>
                  Página web informativa creada para presentar Project IDX, una
                  plataforma de desarrollo en la nube de Google impulsada por
                  inteligencia artificial.
                </p>
              </div>
              <div className="flex justify-center">
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                  onClick={() =>
                    openLink("https://blog-project-idk.vercel.app/")
                  }
                >
                  <p className="flex items-center gap-2">
                    Project-IDX
                    <span>↗</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5 bg-[#1E293B] rounded-2xl border border-slate-700/60 flex flex-col gap-5 h-fit">
            <div className="flex justify-center">
              <Image
                src={Abstract}
                alt=""
                width={500}
                height={300}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="text-center">
              <p>Abstract</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <div>
                <p>
                  Página web desarrollada como propuesta para una empresa, con
                  el objetivo de presentar sus servicios e identidad mediante
                  una interfaz moderna y funcional.
                </p>
              </div>
              <div className="flex justify-center">
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                  onClick={() => openLink("https://abstract-blog.vercel.app/")}
                >
                  <p className="flex items-center gap-2">
                    Abstract
                    <span>↗</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5 bg-[#1E293B] rounded-2xl border border-slate-700/60 flex flex-col gap-5 h-fit">
            <div className="flex justify-center">
              <Image
                src={Pyshell}
                alt=""
                width={500}
                height={300}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="text-center">
              <p>Pyshell</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <div>
                <p>
                  Terminal personalizada desarrollada en Python para facilitar
                  tareas comunes de programación, como crear y explorar carpetas
                  de proyectos. Diseñada para agilizar el flujo de trabajo
                  mediante comandos y atajos propios.
                </p>
              </div>
              <div className="flex justify-center">
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                  onClick={() =>
                    openLink("https://github.com/ismaelhtmljs/Pyshell")
                  }
                >
                  <p className="flex items-center gap-2">
                    Pyshell
                    <span>↗</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5 bg-[#1E293B] rounded-2xl border border-slate-700/60 flex flex-col gap-5 h-fit">
            <div className="flex justify-center">
              <Image
                src={DebugCsharp}
                alt=""
                width={500}
                height={300}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="text-center">
              <p>Debug Run Csharp</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <div>
                <p>
                  Terminal personalizada desarrollada en C# para facilitar la
                  creación y gestión de proyectos .NET, como aplicaciones de
                  consola, Windows Forms y Web API. También permite explorar y
                  navegar por el sistema mediante comandos propios.
                </p>
              </div>
              <div className="flex justify-center">
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                  onClick={() =>
                    openLink("https://github.com/ismaelhtmljs/Debug-Run-Csharp")
                  }
                >
                  <p className="flex items-center gap-2">
                    Debug Run Csharp
                    <span>↗</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5 bg-[#1E293B] rounded-2xl border border-slate-700/60 flex flex-col gap-5 h-fit">
            <div className="flex justify-center">
              <Image
                src={DebugCplusplus}
                alt=""
                width={500}
                height={300}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="text-center">
              <p>Debug Run C++</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <div>
                <p>
                  Terminal personalizada desarrollada en C++ para crear
                  proyectos, navegar por el sistema y compilar y ejecutar
                  archivos C++. Diseñada para agilizar tareas comunes durante el
                  desarrollo.
                </p>
              </div>
              <div className="flex justify-center">
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                  onClick={() =>
                    openLink("https://github.com/ismaelhtmljs/Debug-run-cpp")
                  }
                >
                  <p className="flex items-center gap-2">
                    Debug Run C++
                    <span>↗</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5 bg-[#1E293B] rounded-2xl border border-slate-700/60 flex flex-col gap-5 h-fit">
            <div className="flex justify-center">
              <Image
                src={Astro}
                alt=""
                width={500}
                height={300}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="text-center">
              <p>Astro Blog</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <div>
                <p>
                  Proyecto de práctica desarrollado con Astro durante mis
                  primeras etapas de aprendizaje. Una página web de carácter
                  informativo y publicitario, creada para experimentar con
                  nuevas tecnologías y reforzar mis conocimientos de desarrollo
                  web.
                </p>
              </div>
              <div className="flex justify-center">
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                  onClick={() =>
                    openLink(
                      "https://ismaelhtmljs.github.io/Astro-blog-simple/",
                    )
                  }
                >
                  <p className="flex items-center gap-2">
                    Astro Blog
                    <span>↗</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5 bg-[#1E293B] rounded-2xl border border-slate-700/60 flex flex-col gap-5 h-fit">
            <div className="flex justify-center">
              <Image
                src={PortofolioAntiguo}
                alt=""
                width={500}
                height={300}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="text-center">
              <p>Portofolio antiguo</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <div>
                <p>
                  Mi primer portafolio web, desarrollado con conocimientos
                  básicos de programación. Un proyecto que representa mis
                  primeros pasos en el desarrollo web y el inicio de mi
                  experiencia creando proyectos propios.
                </p>
              </div>
              <div className="flex justify-center">
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                  onClick={() => openLink("https://ismaelhtmljs.github.io/")}
                >
                  <p className="flex items-center gap-2">
                    Portofolio antiguo
                    <span>↗</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5 bg-[#1E293B] rounded-2xl border border-slate-700/60 flex flex-col gap-5 h-fit">
            <div className="flex justify-center">
              <Image
                src={Militar}
                alt=""
                width={500}
                height={300}
                className="w-full h-auto rounded-xl"
              />
            </div>
            <div className="text-center">
              <p>Militar vs Zombie</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <div>
                <p>
                  Mi primer videojuego shooter en 2D, desarrollado en 2018
                  utilizando programación visual por bloques. Un proyecto que
                  marcó mis primeros pasos en la creación de videojuegos.
                  Actualmente se encuentra desactualizado y puede presentar
                  algunos errores.
                </p>
              </div>
              <div className="flex justify-center">
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                  onClick={() =>
                    openLink("https://ismael123890.itch.io/militar")
                  }
                >
                  <p className="flex items-center gap-2">
                    Militar vs Zombie
                    <span>↗</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
