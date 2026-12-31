"use client";
import { useState } from "react";
import { FaHtml5 } from "react-icons/fa";
import { FaCss } from "react-icons/fa6";
import { FaJs } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaReact } from "react-icons/fa";
import { BsTypescript } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";
import { IoLogoVercel } from "react-icons/io5";
import { FaNpm } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import Image from "next/image";
import Japon from "@/public/japon.png";
import Español from "@/public/español.jpg";
import { FaNodeJs } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { FaPhp } from "react-icons/fa";
import { SiCplusplus } from "react-icons/si";
import "./about.css";

export default function ABOUTME() {
  const [Active, SetActive] = useState("tech");

  return (
    <div className="p-5 flex flex-col justify-center items-center mt-7.5 gap-5 ConteinerResponsive page-fade">
      <div className="bg-[#1F2937] rounded-2xl p-6 flex flex-col gap-5 w-[70%] ConteinerTextResponsive">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[20px] font-bold text-[#7DD3FC]">About me</h2>
          <div
            className="h-px w-32 bg-[#7DD3FC] md:w-96 aos-init aos-animate"
            data-aos="zoom-in-left"
            data-aos-duration="600"
          ></div>
        </div>
        <div>
          <div className="flex flex-col gap-2.5">
            <p className="font-medium md:text-xl">
              ¡Hola a todos! Me llamo Ismael Guerrero.
            </p>
            <p className="font-medium md:text-xl">
              Comencé a estudiar programación por cuenta propia a los 8 años.
              Durante mi trayectoria he pasado por distintas etapas de
              aprendizaje y estancamiento, pero poco a poco fui construyendo mis
              propias bases y desarrollando proyectos, desde ideas sencillas
              hasta otras más avanzadas.
            </p>
            <p className="font-medium md:text-xl">
              El desarrollo web es una de las áreas que más me interesan, ya que
              fue una de las primeras ramas de la programación que exploré.
            </p>
            <p className="font-medium md:text-xl">
              Actualmente estoy retomando algunos de mis proyectos antiguos,
              actualizando mis conocimientos y fortaleciendo mis habilidades
              como programador.
            </p>
          </div>
        </div>
      </div>
      <div className="w-[70%] p-2.5 ConteinerSkillsResponsive">
        <article className="flex flex-col gap-5">
          <header className="flex gap-2.5 items-center">
            <div
              className="h-px w-10 bg-[#7DD3FC] md:w-20 aos-init aos-animate"
              data-aos="zoom-in-left"
              data-aos-duration="600"
            ></div>
            <h2 className="text-[20px] font-bold text-[#7DD3FC]">Skills</h2>
          </header>
          <section className="flex flex-col gap-7.5">
            <div className="flex gap-5">
              <div className="bg-[#273449] rounded-xl buttonSkillsResponsive">
                <button
                  type="button"
                  onClick={() => SetActive("tech")}
                  className={`flex-1 p-3 font-semibold TextSkillsButtonResponsive transition-colors duration-300 cursor-pointer ${Active === "tech" ? "text-[#7DD3FC] border-b-2 border-[#7DD3FC]" : "text-gray-400 hover:text-white"}`}
                >
                  Tech stack
                </button>
              </div>
              <div className="bg-[#273449] rounded-xl buttonSkillsResponsive">
                <button
                  type="button"
                  onClick={() => SetActive("tools")}
                  className={`flex-1 p-3 font-semibold TextSkillsButtonResponsive transition-colors duration-300 hover:cursor-pointer ${Active === "tools" ? "text-[#7DD3FC] border-b-2 border-[#7DD3FC]" : "text-gray-400 hover:text-white"}`}
                >
                  Tools
                </button>
              </div>
              <div className="bg-[#273449] rounded-xl buttonSkillsResponsive">
                <button
                  type="button"
                  onClick={() => SetActive("language")}
                  className={`flex-1 p-3 font-semibold TextSkillsButtonResponsive transition-colors duration-300 hover:cursor-pointer ${Active === "language" ? "text-[#7DD3FC] border-b-2 border-[#7DD3FC]" : "text-gray-400 hover:text-white"}`}
                >
                  Language
                </button>
              </div>
            </div>
            <div>
              <div className="grid grid-cols-2 gap-4 gridSkillsResponive">
                {Active === "tech" ? (
                  <>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <FaHtml5 className="text-[45px] text-orange-600" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>HTML</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">
                            Intermedio{" "}
                            <span className="spanSkillsResponsive">-</span>{" "}
                            Avanzado
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <FaCss className="text-[45px] text-purple-600" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>CSS</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Intermedio</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <FaJs className="text-[45px] text-yellow-500" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>JavaScript</p>
                        </div>
                        <div className="text-[#FACC15]">
                          <p>Básico - Intermedio</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <RiTailwindCssFill className="text-[45px] text-cyan-600" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>Tailwind CSS</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Intermedio</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <FaReact className="text-[45px] text-blue-500" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>React JS</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Básico - Intermedio</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <BsTypescript className="text-[45px] text-blue-500" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>TypeScript</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Básico - Intermedio</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <FaNodeJs className="text-[45px] text-green-700" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>NodeJS</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Básico</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <FaPython className="text-[45px] text-blue-500" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>Python</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Básico - Intermedio</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <FaPhp className="text-[45px] text-gray-600" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>PHP</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Básico - Intermedio</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <SiCplusplus className="text-[45px] text-cyan-400" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>C++</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Básico</p>
                        </div>
                      </div>
                    </div>
                  </>
                ) : Active === "tools" ? (
                  <>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <FaGithub className="text-[45px] text-black" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>GitHub</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">
                            Gestión de repositorios.
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <IoLogoVercel className="text-[45px] text-black" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>Vercel</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Hosting</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <FaNpm className="text-[45px] text-red-600" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>NPM</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Packge Manager</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <VscVscode className="text-[45px] text-cyan-600" />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>Visual Studio Code</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Editor de codigo</p>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <Image
                          src={Japon}
                          alt=""
                          width={55}
                          height={55}
                          className="rounded-xl"
                        />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>Japonés</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Básico N5</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 border border-[#7DD3FC]/30 p-2.5 rounded-xl hover:cursor-default">
                      <div>
                        <Image
                          src={Español}
                          alt=""
                          width={55}
                          height={55}
                          className="rounded-xl"
                        />
                      </div>
                      <div className="flex flex-col">
                        <div>
                          <p>Español</p>
                        </div>
                        <div>
                          <p className="text-[#FACC15]">Nativo</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
