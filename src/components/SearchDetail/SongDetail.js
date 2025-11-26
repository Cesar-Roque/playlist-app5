import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ErrorSong, ErrorDetail, LoadingDetails, Error, SongLink, H2Song, Artist, Album, Genre, Year, ImgAlbum, Refence, DescriptionSong } from "./styles";

const SongDetail = () => {
  const { id } = useParams(); // obtiene el ID desde la URL
  const [song, setSong] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error] = useState(null);

  useEffect(() => {
    const fetchSongDetail = async () => {
      try {
        const proxyUrl = `https://api.allorigins.win/raw?url=`;
        const apiUrl = `https://theaudiodb.com/api/v1/json/523532/track.php?h=${id}`;
        const fullUrl = proxyUrl + encodeURIComponent(apiUrl);

        const response = await fetch(fullUrl);
        const data = await response.json();

        if (data?.track && data.track.length > 0) {
          setSong(data.track[0]);
        } else {
          ErrorSong("No se encontró la canción.");
        }
      } catch (err) {
        ErrorDetail("Error al obtener los detalles de la canción.");
      } finally {
        setLoading(false);
      }
    };

    fetchSongDetail();
  }, [id]);

  if (loading) return <LoadingDetails>Cargando detalles...</LoadingDetails>;
  if (error) return <Error className="error">{error}</Error>;

  return (
    <div className="song-detail">
      <SongLink to="/">← Volver al buscador</SongLink>

      <H2Song>{song.strTrack}</H2Song>
      <Artist><strong>Artista:</strong> {song.strArtist}</Artist>
      <Album><strong>Álbum:</strong> {song.strAlbum}</Album>
      <Genre><strong>Género:</strong> {song.strGenre}</Genre>
      <Year><strong>Año:</strong> {song.intYearReleased}</Year>
      {song.strTrackThumb && (
        <ImgAlbum src={song.strTrackThumb} alt={song.strTrack} width="250" />
      )}
      {song.strMusicVid && (
        <p>
          <Refence href={song.strMusicVid} target="_blank" rel="noopener noreferrer">
             Ver videoclip
          </Refence>
        </p>
      )}
      {song.strDescriptionEN && <DescriptionSong>{song.strDescriptionEN}</DescriptionSong>}
    </div>
  );
};

export default SongDetail;