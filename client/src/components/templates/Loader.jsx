const Loader = ({ text }) => {
  return (
    <div className="flex flex-col h-screen items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <p className="mt-4 text-gray-500">{text}</p>
    </div>
  )
}

export default Loader
