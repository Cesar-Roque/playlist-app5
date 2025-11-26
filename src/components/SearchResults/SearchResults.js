import React from "react";
import { useDispatch } from "react-redux";
import { addSong } from "../redux/songs";

const SearchResults = ({ songs }) => {
  const dispatch = useDispatch();

  if (!songs || songs.length === 0) {
    return <p>No se encontraron canciones.</p>;
  }

  const handleAddSong = (song) => {
    // Despacha la acción addSong con los datos mínimos requeridos
    const songData = {
      id: song.idTrack || song.idAlbum || song.id, // usa el campo que tengas disponible
      title: song.strTrack || song.strAlbum,
      artist: song.strArtist,
      album: song.strAlbum || "Desconocido",
    };

    dispatch(addSong(songData));
  };

  return (
    <div className="songs-container">
      <h2>Resultados</h2>
      <ul>
        {songs.map((song) => (
          <li key={song.idTrack || song.idAlbum}>
            <h3>{song.strTrack || song.strAlbum}</h3>
            <p>Artista: {song.strArtist}</p>
            <p>Álbum: {song.strAlbum}</p>

            {song.strAlbumThumb && (
              <img
                src={song.strAlbumThumb}
                alt={song.strAlbum}
                style={{ width: "100px", borderRadius: "8px" }}
              />
            )}

            <button onClick={() => handleAddSong(song)}>
              Agregar a mi biblioteca
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchResults;
