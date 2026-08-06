import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sobre | Rodolfo Borin',
  description: 'Conheça mais sobre Rodolfo Borin, especialista em Inteligência Artificial, automações, desenvolvimento web e finanças.',
};

export default function SobrePage() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 py-16 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Título Principal */}
        <header className="space-y-4 border-b border-gray-800 pb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Sobre <span className="text-blue-500">Rodolfo Borin</span>
          </h1>
          <p className="text-lg text-gray-400">
            Inteligência Artificial, Automações e Estratégia de Negócios na prática.
          </p>
        </header>

        {/* Conteúdo Principal */}
        <article className="space-y-6 text-gray-300 leading-relaxed text-base sm:text-lg">
          <p>
            Seja bem-vindo ao meu espaço oficial de artigos, tutoriais e análises sobre o ecossistema moderno de tecnologia e inteligência artificial.
          </p>
          
          <p>
            Como especialista em ecossistema digital, automações com IA e desenvolvimento, meu objetivo com este blog é descomplicar ferramentas avançadas e mostrar como aplicar a tecnologia para gerar valor real, otimizar processos e construir produtos inovadores.
          </p>

          <p>
            Aqui você encontrará análises aprofundadas sobre agentes de IA, soluções de automação para negócios, dicas de desenvolvimento de produtos e insights sobre finanças aplicadas à inovação.
          </p>
        </article>

        {/* Bloco de Ação / Rodapé */}
        <footer className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            Quer trocar uma ideia ou acompanhar novas atualizações?
          </p>
          <Link 
            href="/" 
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm rounded-lg transition-colors"
          >
            Ver Artigos Recentes
          </Link>
        </footer>

      </div>
    </main>
  );
}