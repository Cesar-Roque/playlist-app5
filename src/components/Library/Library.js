import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeSong } from "../../redux/libraryReducer";

const Library = () => {
  const dispatch = useDispatch();
  const songs = useSelector((state) => state.library.songs);

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const handleSongRemove = (id) => {
    dispatch(removeSong(id));
  };

  return (
    <div className="library-container">
      {songs.length === 0 ? (
        <h1>No tienes canciones en tu biblioteca.</h1>
      ) : (
        <ul>
          {songs.map((song) => (
            <li key={song.id}>
              {song.artist} - {song.title} - {formatDuration(song.duration)}
              <button onClick={() => handleSongRemove(song.id)}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Library;