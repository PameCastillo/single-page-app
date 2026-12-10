import { useEffect, useRef, useState } from "react";

function MusicPlayer({ currentSong, onNext, onPrevious }) {
    const audioRef = useRef(null);
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        if (!currentSong) return;

        audioRef.current.pause();
        audioRef.current.src = currentSong.audio;
        audioRef.current.load();

        setPlaying(false);

    }, [currentSong]);

    const togglePlay = async () => {
        if (!currentSong) return;
        if (playing) {
            audioRef.current.pause();
        } else {
            try {
                await audioRef.current.play();
            } catch (error) {
                console.error("Error al reproducir:", error);
            }
        }
    };

    return (
        <div className="player">
            <audio ref={audioRef} onEnded={onNext} onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)}/>

            <div className="player-song">
                {currentSong ? (
                <>
                    <img src={currentSong.image} alt={currentSong.title} />

                    <div>
                        <h4>{currentSong.title}</h4>
                        <p>{currentSong.artist}</p>
                    </div>
                </>

                ) : (
                    <p>🎵 Selecciona una canción</p>
                )}
            </div>
            <div className="player-controls">
                <button onClick={onPrevious}>⏮</button>
                <button className="play-button" onClick={togglePlay}>
                    {playing ? "⏸" : "▶"}
                </button>
                <button onClick={onNext}>⏭</button>
            </div>
            <div className="player-label">
                Kodigo Music 🎵
            </div>
        </div>
    );
}

export default MusicPlayer;