import {AppInput } from "./styles"
import { AppButton } from "./styles"

const SearchBar = ({ onSearch, searchParams, setSearchParams }) => {
        // Enviamos ambos campos (artista y canción) al componente padre
        const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(searchParams);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        // Actualizamos solo el campo que se modifica manteniendo el resto
        setSearchParams((prev) => ({ ...prev, [name]: value }));
    };

    const { artist, track } = searchParams;

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
                    {/* Campo específico para el artista */}
            <AppInput
                type="text"
                name="artist"
                placeholder="Artista (ej. Coldplay)"
                value={artist}
                onChange={handleInputChange}
                className="search-input"
            />
                    {/* Campo específico para la canción */}
            <AppInput
                type="text"
                name="track"
                placeholder="Canción (ej. Yellow)"
                value={track}
                onChange={handleInputChange}
                className="search-input"
            />
             
            <AppButton
                type="submit"
                className="search-button"
                disabled={!artist.trim() || !track.trim()}
                aria-label="Buscar"
            >
                🔍
            </AppButton>
        </form>
    );
};

export default SearchBar;