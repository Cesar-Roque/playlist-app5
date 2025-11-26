import styled from "styled-components";
import { Link } from "react-router-dom";

const ErrorSong = styled.text`
font-family: "Bitcount Grid Single", system-ui;
color: #f20d0dff;
font-size: 20px;
`;

const ErrorDetail = styled.text`
font-family: "Bitcount Grid Single", system-ui;
color: #f20d0dff;
font-size: 20px;
`;

const LoadingDetails = styled.text`
font-family: "Bitcount Grid Single", system-ui;
color: #000;
font-size: 20px;
`;

const Error = styled.text`
font-family: "Bitcount Grid Single", system-ui;
color: #f20d0dff;
font-size: 20px;
`
const SongLink = styled(Link)`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;

const H2Song = styled.text`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;

const Artist = styled.text`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;

const Album = styled.text`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;

const Genre = styled.text`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;

const Year = styled.text`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;

const ImgAlbum = styled.img`
padding: 0.5em;
margin: 0.5em;
box-shadow: 0 10px 10px rgba(0, 0, 0, 0.3);
`;

const Refence = styled.a`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;

const DescriptionSong = styled.text`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`

export {
    ErrorSong,
    ErrorDetail,
    LoadingDetails,
    Error,
    SongLink,
    H2Song,
    Artist,
    Album,
    Genre,
    Year,
    ImgAlbum,
    Refence,
    DescriptionSong
}