export default function Header({ dark = true, onToggleTheme }) {
  // classes dinâmicas baseadas no tema (usamos a prop `dark` para não depender de hooks externos)
  const headerBg = dark
    ? 'bg-[#0f1720]/95 border-b border-[#23313a] text-gray-100'
    : 'bg-white/95 border-b border-gray-200 text-gray-900'

  const themeBtn = dark
    ? 'bg-[#2F6B3F] text-white hover:bg-[#356f45]'
    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'

  const loginBtn = dark
    ? 'bg-[#122428] text-gray-100 hover:bg-[#163033] border border-transparent'
    : 'bg-white text-gray-900 hover:bg-gray-50 border border-gray-200'

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 ${headerBg} backdrop-blur-sm`}
      role="banner"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo + nome */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-md flex items-center justify-center"
            style={{ backgroundColor: dark ? '#2F6B3F' : '#2C3E50' }}
            aria-hidden
          >
            {/* ícone simples de livro */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="3"
                y="4"
                width="14"
                height="14"
                rx="2"
                stroke="white"
                strokeWidth="1.5"
              />
              <path
                d="M7 7H15"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <span className="font-medium text-lg select-none">BookLib</span>
        </div>

        {/* Ações do header */}
        <div className="flex items-center gap-3">
          {/* botão tema */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Alternar tema"
            className={`p-2 rounded-md ${themeBtn} transition focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-green-400 cursor-pointer`}
          >
            {/* SVG trocável: sol quando dark=true (mostrar opção de ir pro claro), lua quando dark=false */}
            {dark ? (
              /* ícone SOL (porque está em dark -> ao clicar vai para claro) */
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <circle
                  cx="12"
                  cy="12"
                  r="3"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <path
                  d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              /* ícone LUA */
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                  stroke="#333"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          {/* botão Entrar */}
          <button
            type="button"
            className={`px-3 py-1.5 rounded-md flex items-center gap-2 ${loginBtn} transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gray-300`}
            aria-label="Entrar"
          >
            {/* ícone usuário simples */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M16 11a4 4 0 10-8 0"
                stroke={dark ? 'white' : '#333'}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 14v7"
                stroke={dark ? 'white' : '#333'}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-sm">Entrar</span>
          </button>
        </div>
      </div>
    </header>
  )
}
