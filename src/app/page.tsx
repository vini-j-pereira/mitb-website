import Link from "next/link";
import blocosImg from "../../public/cubo-retro.png";
import Squares from '../_components/Squares';
import TextType from '../_components/TextType';
import AnimatedSocialLinks from "@/_components/AnimatedSocialLinks";
import { BookmarkSimpleIcon } from '@phosphor-icons/react/dist/ssr'
import Image from "next/image";

export default function Home() {
  return (
    <div className="relative w-screen min-h-screen pt-35">
      {/* Background animado que ocupa toda a tela */}
      <div className="fixed inset-0 -z-10">
        <Squares
          speed={0.2}
          squareSize={40}
          direction='diagonal'
          borderColor='#7979793b'
          hoverFillColor='#ffffff3b'
        />
      </div>

      {/* Conteúdo da página (fica sobre o background) */}
      <div className="relative z-10 pt-10"> {/* pt-20 para dar espaço para o header fixo */}
        <AnimatedSocialLinks />
        <section className=" flex flex-col items-center justify-center gap-3">
          <div>
            <Image
              src={blocosImg}
              alt="Cubo"
              width={200}
              height={200} />
          </div>
          <div className="text-center text-[#e5e8ca]">
            <h1 className="text-6xl font-bold mb-6">
              <TextType
                text={["Blockchain", "Web3", "do conceito", "ao código", "Main in the Block"]}
                typingSpeed={80}
                pauseDuration={2000}
                showCursor={true}
                cursorCharacter="|"
              />
            </h1>
            <p className="text-xl mb-8">
              Receba a nossa newslleter no Substack
            </p>
            <div className="flex gap-5 items-center justify-center z-0">
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href="https://viniciusjosepereira.substack.com/?utm_campaign=profile_chips">
                <button
                  className="bg-[#e5e8ca] text-black px-8 py-3 rounded-lg font-semibold hover:bg-[#4d4d4d] hover:text-[#e5e8ca] transition cursor-pointer flex items-center justify-center z-0">
                  Inscrever-se <BookmarkSimpleIcon size={30} />
                </button>
              </Link>
            </div>

          </div>
        </section>

        {/* Outras seções da sua página */}
        <section className="flex justify-center items-center">
          <div className="text-white text-center w-[80%] px-5 bg-white/10 border border-[#e5e8ca] rounded-2xl mt-20">
            <h2 className="text-4xl font-bold mb-6 mt-6">Sobre a Man in the Block</h2>
            <p className="px-5 py-5 text-xl " >
              A Man in the Block é uma iniciativa dedicada a explorar, desenvolver e divulgar o potencial da tecnologia blockchain e do ecossistema Web3. Nosso propósito é tornar esse         universo   mais acessível, transparente e compreensível, conectando o público em geral e profissionais da área por meio de conteúdo educativo, técnico e analítico.
              Por meio de artigos, projetos e experimentos práticos, buscamos aproximar pessoas da inovação descentralizada — desde curiosos que desejam entender os fundamentos da blockchain até desenvolvedores que querem aprofundar seus conhecimentos em código e arquitetura.
              Nosso compromisso é com a clareza, o conhecimento e a construção coletiva de um futuro digital mais aberto e confiável.</p>
          </div>
        </section>

        <section className="min-h-screen flex items-center justify-center">
          <div className="text-[#e5e8ca] text-center">
            <h2 className="text-4xl font-bold mb-6">Seção 1</h2>
            <p>Conteúdo para scroll</p>
            <Image src={blocosImg} alt="logo" />
          </div>
        </section>

        <section className="min-h-screen flex items-center justify-center">
          <div className="text-[#e5e8ca] text-center">
            <h2 className="text-4xl font-bold mb-6">Seção 2</h2>
            <p>Mais conteúdo para scroll</p>
            <Image src={blocosImg} alt="logo" />
          </div>
        </section>
      </div>
    </div>
  );
}