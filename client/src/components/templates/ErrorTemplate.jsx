const ErrorTemplate = ({ title, subtitle, children }) => {
  return (
    <div className="flex flex-col h-screen items-center justify-center bg-gray-50">
      <h2 className="text-2xl font-bold text-red-600 mb-4">{title}</h2>
      <p className="mb-4 text-gray-700">{subtitle}</p>
      {children}
    </div>
  )
}

export default ErrorTemplate
