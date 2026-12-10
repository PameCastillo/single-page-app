import { useState } from "react";

function MusicCard({ song, onPlay, onDelete, canDelete = false }) {
    const [showConfirm, setShowConfirm] = useState(false);

    const handleDelete = () => {
        onDelete(song.id);
        setShowConfirm(false);
    };

    return (
        <>
        <div className="music-card">
            <img src={song.image} alt={song.title}/>
            <h3>{song.title}</h3>
            <p>{song.artist}</p>

            <button disabled={!song.audio} onClick={() => {if (song.audio) onPlay(song);}}>
                {song.audio ? "▶ Reproducir" : "Vista previa no disponible"}
            </button>

            {song.storeUrl && (
                <a href={song.storeUrl} target="_blank" rel="noopener noreferrer">
                    Ver en iTunes
                </a>
            )}

            {canDelete && (
                <button className="delete-button" onClick={() => setShowConfirm(true)}>
                    🗑 Eliminar
                </button>
            )}
        </div>

        {showConfirm && (
            <div className="modal-overlay">
                <div className="confirm-modal">
                    <div className="confirm-icon">
                        🗑️
                    </div>
                    
                    <h2>¿Eliminar canción?</h2>
                    <p>
                        ¿Estás seguro de que deseas eliminar<strong> "{song.title}" </strong>de tu colección?
                    </p>
                    
                    <span className="confirm-warning">Esta acción no se puede deshacer.</span>

                    <div className="confirm-actions">
                        <button className="cancel-button" onClick={() => setShowConfirm(false)}>
                            Cancelar
                        </button>
                        <button className="confirm-delete-button" onClick={handleDelete}>
                            Sí, eliminar
                        </button>
                    </div>
                </div>
            </div>
        )}
        </>
    );
}

export default MusicCard;