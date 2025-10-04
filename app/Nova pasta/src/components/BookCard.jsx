// import { EyeIcon } from '@heroicons/react/24/outline' // ícone para o botão

const BookCard = ({ book, dark }) => {
  const cardBg = dark ? 'bg-[#1a2530]' : 'bg-white'
  const textColor = dark ? 'text-gray-200' : 'text-gray-900'
  const authorColor = dark ? 'text-gray-400' : 'text-gray-600'
  const descColor = dark ? 'text-gray-300' : 'text-gray-700'
  const btnBg = dark
    ? 'bg-gray-700 hover:bg-gray-600'
    : 'bg-gray-100 hover:bg-gray-200'

  return (
    <div
      className={`flex flex-col rounded-xl shadow-md ${cardBg} p-4 w-64 transition-transform duration-300 transform hover:scale-105`}
    >
      <div className="flex justify-center mb-3">
        <img
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          className="h-40 w-28 object-cover rounded-md"
        />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className={`text-md font-semibold ${textColor} line-clamp-2`}>
          {book.title}
        </h3>
        <p className={`text-sm italic ${authorColor} line-clamp-1`}>
          {book.author}
        </p>
        <p className={`text-xs mt-2 ${descColor} line-clamp-3`}>
          "{book.description}"
        </p>
        <p className={`text-xs ${authorColor} mt-2`}>{book.pages} páginas</p>
        <button
          className={`mt-3 flex items-center gap-2 px-3 py-1 rounded-md text-sm font-medium ${btnBg} text-gray-900`}
        >
          {/* <EyeIcon className="h-4 w-4" /> */}
          Detalhes
        </button>
      </div>
    </div>
  )
}

export default BookCard
