"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaGithub } from "react-icons/fa";

export default function HEADER() {
  const openLink = (src: string) => {
    window.open(src, "_blank");
  };

  const pathname = usePathname();

  const IsActive = (href: string) =>
    pathname === href ? "text-green-500" : "text-white";

  return (
    <header className="p-4 sticky top-0 z-50 backdrop-blur-2xl border-b border-white/10">
      <div className="flex place-content-around items-center">
        <div>
          <div className="p-2 hover:cursor-default">
            <p className="text-[20px] font-bold hover:cursor-default">IG</p>
          </div>
        </div>
        <div>
          <nav className="p-3">
            <div className="list-none flex gap-5">
              <li>
                <Link
                  href="/"
                  onClick={() => IsActive("/")}
                  className={`hover:text-green-500 ${IsActive("/")}`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={() => IsActive("/about")}
                  className={`hover:text-green-500 ${IsActive("/about")}`}
                >
                  About
                </Link>
              </li>
              <li>
                <a
                  href="/projects"
                  className={`hover:text-green-500 ${IsActive("/projects")}`}
                >
                  Projects
                </a>
              </li>
            </div>
          </nav>
        </div>
        <div>
          <div>
            <FaGithub
              className="text-[25px] hover:cursor-pointer"
              onClick={() => openLink("https://github.com/ismaelhtmljs")}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
