import { useEffect, useState } from "react";
import MusicCard from "../components/MusicCard";

function Home({ onPlay }) {
    const [songs, setSongs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const callbackName = `itunesHome_${Date.now()}`;
        const script = document.createElement("script");

        const params = new URLSearchParams({
            term: "music",
            country: "sv",
            media: "music",
            entity: "song",
            limit: "50",
            callback: callbackName
        });

        script.src = `https://itunes.apple.com/search?${params.toString()}`;

        window[callbackName] = (data) => {
            const canciones = data.results.map((track) => ({
                id: track.trackId,
                title: track.trackName,
                artist: track.artistName,
                image: track.artworkUrl100?.replace(
                "100x100bb",
                "600x600bb"
                ) || track.artworkUrl100,
                audio: track.previewUrl || "",
                storeUrl: track.trackViewUrl
            }));

            setSongs(canciones);
            setLoading(false);

            delete window[callbackName];
            script.remove();
        };

        script.onerror = () => {
            setError("No fue posible cargar las canciones.");
            setLoading(false);

            delete window[callbackName];
            script.remove();
        };

        document.body.appendChild(script);

        return () => {
            delete window[callbackName];
            script.remove();
        };
    }, []);

    return (
        <section className="content">
            <div className="welcome">
                <div>
                    <p className="subtitle">
                        BIENVENIDO A TU ESPACIO MUSICAL
                    </p>
                    <h1>
                        La música que <span>te mueve.</span>
                    </h1>
                    <p>
                        Descubre nuevas canciones y disfruta de tus artistas favoritos.
                    </p>
                </div>
                <div className="music-decoration">🎧</div>
            </div>
            <h2>🎵 Descubre música</h2>
            {loading && (
                <p>Cargando canciones... 🎧</p>
            )}

            {error && (
                <p className="error">{error}</p>
            )}

            {!loading && !error && (
                <>
                <div className="music-grid">
                    {songs.length > 0 ? (
                        songs.map((song) => (
                            <MusicCard
                            key={song.id}
                            song={song}
                            onPlay={onPlay}
                            />
                        ))
                    ) : (
                        <p>No se encontraron canciones.</p>
                    )}
                </div>
                <p className="itunes-credit">
                    Información musical y vistas previas proporcionadas por iTunes.
                </p>
                </>
            )}
        </section>
    );
}

export default Home;