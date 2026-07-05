import { BrowserRouter as Routes, Route, Navigate } from 'react-router-dom';
import { MusicProvider } from './contexts/MusicContext';
import Library from './components/Library';
import Playlists from './components/Playlists';
import Player from './components/Player';
import Upload from './components/Upload';

function App() {
  return (
    <MusicProvider>
      <div className="min-h-screen bg-gray-900 text-white">
        <header className="bg-gray-800 p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Music Player</h1>
          <nav className="space-x-4">
            <a href="#library" className="hover:text-gray-300">Library</a>
            <a href="#playlists" className="hover:text-gray-300">Playlists</a>
            <a href="#upload" className="hover:text-gray-300">Upload</a>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Navigate to="/library" replace />} />
          <Route path="/library" element={<Library />} />
          <Route path="/playlists" element={<Playlists />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="*" element={<Navigate to="/library" replace />} />
        </Routes>

        {/* Always visible player bar */}
        <PlayerBar />
      </div>
    </MusicProvider>
  );
}

export default App;