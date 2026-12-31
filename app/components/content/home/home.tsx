"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import Typed from "typed.js";

export default function HOME() {
  const OpenRepo = (src: string) => {
    window.open(src, "_blank");
  };

  const TypeRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(TypeRef.current, {
      strings: ["DESARROLLADOR WEB", "PROGRAMADOR FRONT-END"],
      typeSpeed: 40,
      backSpeed: 30,
      loop: true,
    });
    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div className="pt-6 sm:pt-9 lg:pt-12 xl:pt-14 page-fade">
      <div className="flex flex-col ItemsResponsiveHome items-center md:flex-row p-3 sm:p-4 lg:p-8 xl:p-10 2xl:p-12 gap-8 lg:gap-10 xl:gap-14">
        <div className="flex flex-col sm:gap-5 w-full md:w-[55%] lg:w-[55%] xl:w-[60%]">
          <div>
            <p className="text-xl">hola, soy</p>
          </div>
          <div>
            <p className="text-[35px] font-bold">Ismael Guerrero</p>
          </div>
          <div>
            <span
              ref={TypeRef}
              className="text-[55px] TypeResponsiveHome font-bold text-[#10B981]"
            ></span>
          </div>
          <div className="flex flex-col gap-5">
            <div className="w-auto mt-5">
              <p className="text-[20px]">
                Me gusta construir experiencias web modernas, funcionales y
                atractivas. Actualmente estoy aprendiendo y desarrollando nuevos
                proyectos.
              </p>
            </div>
            <div className="flex gap-5">
              <div>
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                >
                  <Link href="/projects" className="flex items-center gap-2">
                    Projects
                    <span>↗</span>
                  </Link>
                </div>
              </div>
              <div>
                <div
                  className="p-3.5 bg-[#10B981] w-fit rounded-xl 
              cursor-pointer text-white font-semibold
              hover:bg-[#059669] hover:scale-105
              transition-all duration-300 shadow-lg shadow-emerald-500/20"
                  onClick={() =>
                    OpenRepo(
                      "https://github.com/ismaelhtmljs/WebPersonalPortofolio",
                    )
                  }
                >
                  <p className="flex items-center gap-2">
                    Repositorio
                    <span>↗</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="md:p-5">
          <div className="bg-[#1F2937] rounded-xl w-auto lg:w-107.5 border border-gray-700 shadow-2xl">
            <div className="flex gap-2 p-2 hover:cursor-default">
              <p className="hover:cursor-default">🔴</p>
              <p className="hover:cursor-default">🟡</p>
              <p className="hover:cursor-default">🟢</p>
            </div>
            <div className="border-b border-white/10"></div>
            <div className="p-3 pl-3.75">
              <pre>
                <code>
                  <span className="text-[#C586C0]">const </span>
                  <span className="text-[#9CDCFE]">developer </span>
                  <span className="text-white">= </span>
                  <span className="text-[#DCDCAA]">{"{"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-[#9CDCFE]">name</span>
                  <span className="text-white">: </span>
                  <span className="text-[#CE9178]">
                    {'"'}Ismael Guerrero{'"'}
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-[#9CDCFE]">role</span>
                  <span className="text-white">: </span>
                  <span className="text-[#CE9178]">
                    {'"'}Frontend Developer{'"'}
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-[#9CDCFE]">passion</span>
                  <span className="text-white">: </span>
                  <span className="text-[#CE9178]">
                    {"'"}Clean Code{"'"}
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-[#9CDCFE]">status</span>
                  <span className="text-white">: </span>
                  <span className="text-[#CE9178]">
                    {"'"}In Learning{"'"}
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-[#9CDCFE]">learning</span>
                  <span className="text-white">: </span>
                  <span className="text-[#569CD6]">true</span>
                  {"\n"}
                  <span className="text-[#DCDCAA]">{"}"}</span>
                  <span className="text-white">;</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
