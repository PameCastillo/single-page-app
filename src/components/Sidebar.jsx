import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">
            <h2 className="logo">🎵 Kodigo<span>Music</span></h2>

            <p className="menu-title">MENÚ</p>
            
            <nav>
                <NavLink to="/" end>🏠 Inicio</NavLink>
                <NavLink to="/biblioteca">🎧 Biblioteca</NavLink>
                <NavLink to="/agregar">➕ Agregar canción</NavLink>
            </nav>
            <div className="sidebar-footer">
                🎧 Tu música, tu momento.
            </div>
        </aside>
    );
}

export default Sidebar;