const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="loading-spinner"></div>
      <p className="mt-4 text-gray-500">{message}</p>
    </div>
  )
}

export default LoadingSpinner
