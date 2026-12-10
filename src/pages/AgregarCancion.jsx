import { useState } from "react";

function AgregarCancion({ onAdd }) {
    const [form, setForm] = useState({
        title: "",
        artist: "",
        image: "",
        audio: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
        setError("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.title.trim() || !form.artist.trim() || !form.image.trim() || !form.audio.trim()) {
            setError("Todos los campos son obligatorios.");
            return;
        }

        onAdd({
            id: Date.now(),
            ...form
        });

        setForm({
            title: "",
            artist: "",
            image: "",
            audio: ""
        });
    };

    return (
        <section className="content">
            <div className="form-container">
                <h1>Agregar canción 🎵</h1>
                <p>Amplía tu colección musical.</p>
                <form onSubmit={handleSubmit}>
                    <label>Nombre de la canción</label>
                    <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Ej. Mi canción favorita"/>
                    
                    <label>Nombre del artista</label>
                    <input type="text" name="artist" value={form.artist} onChange={handleChange} placeholder="Ej. Artista musical"/>
                    
                    <label>URL de la portada</label>
                    <input type="url" name="image" value={form.image} onChange={handleChange} placeholder="https://..."/>

                    <label>URL del archivo de audio</label>
                    <input type="url" name="audio" value={form.audio} onChange={handleChange} placeholder="https://..."/>

                    {error && (
                        <p className="error">{error}</p>
                    )}

                    <button type="submit">
                        Agregar canción
                    </button>
                </form>
            </div>
        </section>
    );
}

export default AgregarCancion;