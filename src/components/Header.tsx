import Link from 'next/link';

export function Header() {
  return (
    <header className="w-full border-b border-gray-800 bg-gray-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo / Nome do Blog - Responsivo: text-xs no mobile, md:text-xl no notebook */}
        <Link 
          href="/" 
          className="text-xs sm:text-sm md:text-xl font-bold tracking-tight text-white hover:text-blue-400 transition-colors"
        >
          Rodolfo Borin<span className="text-blue-500">.ai</span>
        </Link>

        {/* Links de Navegação */}
        <nav className="flex items-center space-x-6 text-sm font-medium text-gray-300">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <Link href="#artigos" className="hover:text-white transition-colors">
            Artigos
          </Link>
          <Link href="#sobre" className="hover:text-white transition-colors">
            Sobre
          </Link>
        </nav>
      </div>
    </header>
  );
}