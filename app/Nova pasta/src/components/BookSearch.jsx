import { useState } from 'react'
import BookCard from './BookCard'

export default function BookSearchPage({ dark }) {
  const [query, setQuery] = useState('')
  const [books, setBooks] = useState(null)

  const tags = [
    'Harry Potter',
    'Dom Casmurro',
    'O Pequeno Príncipe',
    'Sherlock Holmes',
  ]

  function handleSearch(e) {
    e && e.preventDefault()
    // Mock data to simulate a search result
    const mockBooks = [
      {
        cover: 'https://placehold.co/300x450/E9D8A4/000000?text=Sem+Capa',
        title: 'Dom Casmurro',
        author: 'Machado de Assis',
        description:
          'Bentinho e Capitu são criados juntos e se apaixonam, mas a paixão é colocada à prova por força de uma promessa antiga. O casamento, porém, dá lugar a ciúmes e suspeitas...',
        pages: 312,
      },
      {
        cover: 'https://placehold.co/300x450/2C3E50/FFFFFF?text=Sem+Capa',
        title: 'O Pequeno Príncipe',
        author: 'Antoine de Saint-Exupéry',
        description:
          'Um piloto cai no deserto do Saara e encontra um pequeno príncipe que veio de um asteróide distante. Através de suas conversas, o autor reflete sobre a vida, o amor e a amizade.',
        pages: 96,
      },
      {
        cover: 'https://placehold.co/300x450/6096BA/FFFFFF?text=Sem+Capa',
        title: 'Harry Potter e a Pedra Filosofal',
        author: 'J.K. Rowling',
        description:
          'A vida de um garoto órfão, que vive sob as escadas, muda quando ele é convidado a frequentar uma escola de magia.',
        pages: 223,
      },
      {
        cover: 'https://placehold.co/300x450/E9D8A4/000000?text=Sem+Capa',
        title: 'Dom Casmurro - Edição de Bolso',
        author: 'Machado de Assis',
        description:
          'Uma nova edição de "Dom Casmurro" para facilitar a leitura. Conteúdo original com tipografia adaptada para leitura rápida e fácil.',
        pages: 300,
      },
      {
        cover: 'https://placehold.co/300x450/2C3E50/FFFFFF?text=Sem+Capa',
        title: 'Memórias Póstumas de Brás Cubas',
        author: 'Machado de Assis',
        description:
          'Um defunto-autor conta a história de sua vida, de uma forma que inova na literatura brasileira. Um livro que satiriza a sociedade da época, a escravidão e o pessimismo humano.',
        pages: 250,
      },
      {
        cover: 'https://placehold.co/300x450/6096BA/FFFFFF?text=Sem+Capa',
        title: 'A Relíquia',
        author: 'Eça de Queirós',
        description:
          'Teodorico Raposo, um jovem hipócrita e religioso, se aventura em uma viagem a Jerusalém em busca de relíquias sagradas para impressionar sua tia rica.',
        pages: 380,
      },
    ]
    setBooks(mockBooks)
  }

  return (
    <div
      className={`min-h-screen px-6 py-8 ${
        dark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'
      }`}
    >
      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1
            className={`font-extrabold leading-tight ${
              dark ? 'text-[34px] md:text-[48px]' : 'text-[34px] md:text-[48px]'
            }`}
          >
            Descubra Seu Próximo Livro
          </h1>
          <p
            className={`mt-4 text-sm md:text-base ${
              dark ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            Busque por milhões de livros e construa sua biblioteca pessoal
          </p>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="mt-8 flex items-center justify-center"
          >
            <div className="w-full max-w-3xl flex gap-3 items-center">
              <label htmlFor="search" className="sr-only">
                Buscar livros
              </label>
              <div
                className={`flex items-center flex-1 rounded-lg shadow-sm ${
                  dark
                    ? 'bg-[#0b1520] border border-[#23313a]'
                    : 'bg-white border border-gray-200'
                }`}
              >
                <div className="px-4">
                  {/* search icon */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="opacity-60"
                  >
                    <path
                      d="M21 21l-4.35-4.35"
                      stroke={dark ? '#9fb4a9' : '#666'}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="11"
                      cy="11"
                      r="5"
                      stroke={dark ? '#9fb4a9' : '#666'}
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>

                <input
                  id="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar por título, autor, ou assunto..."
                  className={`flex-1 py-3 pr-4 bg-transparent outline-none placeholder-${
                    dark ? 'gray-400' : 'gray-400'
                  }`}
                />

                <button
                  type="submit"
                  className={`ml-2 mr-1 px-4 py-2 rounded-md text-sm font-medium shadow ${
                    dark
                      ? 'bg-[#2F6B3F] text-white hover:bg-[#356f45]'
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M21 21l-4.35-4.35"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="11"
                        cy="11"
                        r="5"
                        stroke="white"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <span>Buscar</span>
                  </div>
                </button>
              </div>
            </div>
          </form>

          {/* Conditionally render content */}
          {books === null ? (
            // Initial state: show "Comece sua jornada" message
            <div className="mt-20">
              <h3
                className={`text-lg font-medium ${
                  dark ? 'text-gray-100' : 'text-gray-800'
                }`}
              >
                Comece sua jornada literária
              </h3>
              <p
                className={`mt-3 text-sm ${
                  dark ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                Use a barra de busca acima para encontrar livros por título,
                autor ou assunto
              </p>

              <div className="mt-8 max-w-xl mx-auto">
                <div
                  className={`rounded-lg p-4 ${
                    dark ? 'bg-[#12202a]' : 'bg-[#f6efe6]'
                  } text-sm`}
                >
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">💡</div>
                    <div
                      className={`${dark ? 'text-gray-300' : 'text-[#4b4b4b]'}`}
                    >
                      Faça login clicando em "Entrar" no canto superior direito
                      para gerenciar sua biblioteca pessoal e acessar o menu do
                      usuário
                    </div>
                  </div>
                </div>

                {/* tags */}
                <div className="flex flex-wrap gap-3 justify-center mt-6">
                  {tags.map((t) => (
                    <button
                      key={t}
                      className={`px-4 py-2 rounded-full text-sm border ${
                        dark
                          ? 'border-[#26353b] bg-transparent'
                          : 'border-gray-200 bg-white'
                      } shadow-sm`}
                      onClick={() => setQuery(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            // Search results state
            <div className="mt-20">
              <div className="flex items-center justify-between mb-4">
                <h2
                  className={`text-xl font-bold ${
                    dark ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  Resultados da busca ({books.length})
                </h2>
                <span
                  className={`text-sm ${
                    dark ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  Filtrar
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {books.map((book, index) => (
                  <BookCard key={index} book={book} dark={dark} />
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="py-6">
        <div className="max-w-6xl mx-auto px-6 text-center text-xs text-gray-400">
          © BookLib — protótipo
        </div>
      </footer>
    </div>
  )
}
