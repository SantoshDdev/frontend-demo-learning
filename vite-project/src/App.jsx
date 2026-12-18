
function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center">
        
        <div className="bg-blue-100 text-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
          🚀
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          Welcome to React
        </h1>

        <p className="text-gray-500 mb-6">
          Your React + Vite + Tailwind CSS project
          is running successfully.
        </p>

        <button
          onClick={() => alert("Tailwind CSS Demo Successful!")}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 w-full"
        >
          Get Started
        </button>

        <p className="text-sm text-green-600 mt-5">
          ✓ Tailwind CSS is working
        </p>

      </div>
    </div>
  );
}

export default App;
