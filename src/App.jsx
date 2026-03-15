import Gallery from "./components/Gallery";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/* Header */}

      <header className="bg-black text-white py-6 shadow-lg">

        <h1 className="text-center text-3xl md:text-4xl font-bold">
          📷 React Photo Gallery
        </h1>

        <p className="text-center text-gray-300 mt-2">
          Explore beautiful photos from around the world
        </p>

      </header>

      <div className="flex-grow">
        <Gallery />
      </div>

      {/* Footer */}

      <footer className="bg-black text-white text-center py-4">

        <p className="text-sm">
          © 2026 Priya | React Photo Gallery
        </p>

      </footer>

    </div>
  );
}

export default App;