import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchBar from "./components/SearchBar/SearchBar";
import useFetch from "./components/hooks/useFetch";
import SongDetail from "./components/SearchDetail/SongDetail";
import { AppText } from "./styles";
import Theme from "./theme";
import { ThemeProvider } from "styled-components";
import GlobalStyle from "./theme/GlobalStyles";
import { AppLoading, AppError, AppNotFound, AppResults, AppSong, AppArtist, AppAlbum, AppLink,AppImg  } from "./components/SearchBar/styles";

const App = () => {
  // Guardamos artista y canción por separado para construir la URL como pide la API
  const [searchParams, setSearchParams] = useState({ artist: "", track: "" });
  const [url, setUrl] = useState("");

  const { data, isLoading, error } = useFetch(url);

  const handleSearch = ({ artist, track }) => {
    const artistValue = artist.trim();
    const trackValue = track.trim();

    if (!artistValue || !trackValue) {
      setUrl("");
      return;
    }

    const encodedArtist = encodeURIComponent(artistValue);
    const encodedTrack = encodeURIComponent(trackValue);
    // La documentación indica que debemos enviar s=artista y t=canción contra la URL con www
    const apiUrl = `/api/v1/json/523532/searchtrack.php?s=${encodedArtist}&t=${encodedTrack}`;
    setUrl(apiUrl);
  };

  return (
    <ThemeProvider theme={Theme}>
      <GlobalStyle />
      <Router>
        <div className="APP">
          <AppText>Buscador de Canciones</AppText>

          <Routes>
            {/* Página principal con el buscador */}
            <Route
              path="/"
              element={
                <>
                  <SearchBar
                    onSearch={handleSearch}
                    searchParams={searchParams}
                    setSearchParams={setSearchParams}
                  />

                  {isLoading && <AppLoading>Cargando resultados...</AppLoading>}
                  {error && <AppError className="error">Error: {error.message}</AppError>}

                  {data?.track ? (
                    <div className="results">
                      <AppResults>
                        Resultados para "{searchParams.artist} - {searchParams.track}"
                      </AppResults>
                      {data.track.map((song) => (
                        <div key={song.idTrack} className="song-card">
                          <AppSong>{song.strTrack}</AppSong>
                          <AppArtist>Artista: {song.strArtist}</AppArtist>
                          <AppAlbum>Álbum: {song.strAlbum}</AppAlbum>
                          {song.strTrackThumb && (
                            <AppImg
                              src={song.strTrackThumb}
                              alt={song.strTrack}
                              width="200"
                            />
                          )}
                          {/* Enlace al detalle */}
                          <AppLink to={`/song/${song.idTrack}`}>
                            Ver detalles
                          </AppLink>
                        </div>
                      ))}
                    </div>
                  ) : (
                    data && (
                      <AppNotFound>
                        No se encontraron resultados para "{searchParams.artist} - {searchParams.track}"
                      </AppNotFound>
                    )
                  )}
                </>
              }
            />

            {/* Página de detalle de canción */}
            <Route path="/song/:id" element={<SongDetail />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
};

export default App;