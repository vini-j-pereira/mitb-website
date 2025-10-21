"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import mitbLogo from "../../public/logo-retro.png";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return(
        <header className="w-full flex justify-center items-center h-30 fixed z-50 overflow-x-hidden">
            <section className={`flex justify-between items-center w-[85%] px-5 border border-[#e5e8ca] rounded-2xl transition-all duration-300 ${
                isScrolled 
                    ? "bg-[#202020]" 
                    : "bg-white/10"
            }`}>
                <div>
                    <Link href="/">
                        <Image
                            src={mitbLogo}
                            alt="Logo MITB"
                            width={80}
                            height={80}/>
                    </Link>
                </div>
                <nav>
                    <ul className="flex gap-5 text-[#e5e8ca]">
                        <li>
                            <Link 
                            className="hover:bg-[#568a99] transition px-4 py-3 rounded-2xl"
                            href="/artigos">
                                Artigos
                            </Link>
                        </li>
                        <li>
                            <Link 
                            className="hover:bg-[#e9a716] transition px-4 py-3 rounded-2xl"
                            href="/projetos">
                                Projetos
                            </Link>
                        </li>
                        <li>
                            <Link 
                            className="hover:bg-[#c7481d] transition px-4 py-3 rounded-2xl"
                            href="/contatos">
                                Contatos
                            </Link>
                        </li>
                    </ul>
                </nav>
            </section>
        </header>
    )
}