import { useState, useEffect } from "react";
import MusicCard from "../components/MusicCard";

function Biblioteca({ songs, onPlay, onDelete }) {
    const [search, setSearch] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const termino = search.trim() || "music";
        const callbackName = `itunesLibrary_${Date.now()}`;
        const script = document.createElement("script");

        const timer = setTimeout(() => {
            setLoading(true);
            setError("");

            const params = new URLSearchParams({
                term: termino,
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

            setResults(canciones);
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
    }, 500);

    return () => {
        clearTimeout(timer);
        delete window[callbackName];
        script.remove();
        };
    }, [search]);

    return (
        <section className="content">
            <h1>Mi biblioteca 🎧</h1>
            <p>Tu colección musical y nuevos descubrimientos.</p>

            {/* MI COLECCIÓN */}
            <h2>💗 Mi colección</h2>
            <div className="music-grid">
                {songs.length > 0 ? (
                    songs.map((song) => (
                        <MusicCard 
                        key={song.id}
                        song={song}
                        onPlay={onPlay}
                        onDelete={onDelete}
                        canDelete={true}
                        />
                    ))
                ) : (
                    <p>Aún no has agregado canciones a tu colección.</p>
                )}
            </div>

            {/* DESCUBRIR MÚSICA */}
            <h2 style={{ marginTop: "40px" }}>
                🎵 Descubre música
            </h2>

            {/* BUSCADOR */}
            <div className="search-box">
                🔍 <input type="text" placeholder="Buscar canción o artista..." value={search} onChange={(e) => setSearch(e.target.value)}/>
            </div>

            {loading && (
                <p>Buscando canciones... 🎧</p>
            )}

            {error && (
                <p className="error">{error}</p>
            )}

            {!loading && !error && (
                <div className="music-grid">
                    {results.length > 0 ? (
                        results.map((song) => (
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
            )}

            {!loading && !error && results.length > 0 && (
                <p className="itunes-credit">
                    Información musical y vistas previas proporcionadas por iTunes.
                </p>
            )}
        </section>
    );
}

export default Biblioteca;