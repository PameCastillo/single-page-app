import { useState } from "react";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import MusicPlayer from "./components/MusicPlayer";

import Home from "./pages/Home";
import Biblioteca from "./pages/Biblioteca";
import AgregarCancion from "./pages/AgregarCancion";

import "./App.css";

const initialSongs = [
  {
    id: 1,
    title: "Dreams",
    artist: "Joakim Karud",
    image: "https://picsum.photos/300?random=1",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Adventure",
    artist: "Musica Relax",
    image: "https://picsum.photos/300?random=2",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Summer",
    artist: "Music World",
    image: "https://picsum.photos/300?random=3",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    id: 4,
    title: "Memories",
    artist: "Relax Music",
    image: "https://picsum.photos/300?random=4",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  }
];

function App() {
  const navigate = useNavigate();

  const [songs, setSongs] = useState(() => {
    const saved = localStorage.getItem("kodigoSongs");
    return saved ? JSON.parse(saved) : initialSongs;
  });

  const deleteSong = (id) => {
    setSongs((previousSongs) => {
      const updatedSongs = previousSongs.filter(
        (song) => song.id !== id
      );

      localStorage.setItem(
        "kodigoSongs",
        JSON.stringify(updatedSongs)
      );

      return updatedSongs;
    });

    if (currentSong?.id === id) {
      setCurrentSong(null);
    }
  };
  
  const [currentSong, setCurrentSong] = useState(null);

  const addSong = (song) => {
    const updatedSongs = [...songs, song];

    setSongs(updatedSongs);

    localStorage.setItem(
      "kodigoSongs",
      JSON.stringify(updatedSongs)
    );

    navigate("/biblioteca");
  };

  const playNext = () => {
    if (!currentSong || songs.length === 0) return;

    const index = songs.findIndex(
      (song) => song.id === currentSong.id
    );

    setCurrentSong(songs[(index + 1) % songs.length]);
  };

  const playPrevious = () => {
    if (!currentSong || songs.length === 0) return;

    const index = songs.findIndex(
      (song) => song.id === currentSong.id
    );

    setCurrentSong(
      songs[(index - 1 + songs.length) % songs.length]
    );
  };

  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<Home onPlay={setCurrentSong} />}
          />

          <Route
            path="/biblioteca"
            element={
              <Biblioteca
                songs={songs}
                onPlay={setCurrentSong}
                onDelete={deleteSong}
              />
            }
          />

          <Route
            path="/agregar"
            element={
              <AgregarCancion onAdd={addSong} />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>

      <MusicPlayer
        currentSong={currentSong}
        onNext={playNext}
        onPrevious={playPrevious}
      />
    </div>
  );
}

export default App;