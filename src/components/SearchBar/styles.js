import styled from "styled-components";
import { Link } from "react-router-dom";

const AppInput = styled.input`
padding: 0.5rem;
margin: 1.1em;
background: rgba(255, 255, 255, 1);
border-radius: 10px;
margin-top: 10px;
border: 2px solid #000000ff;

&::placeholder {
font-family: "Bitcount Grid Single", system-ui;
color: #000000ff;
font-size: 13px;
}
`;

const AppButton = styled.button`
padding: 0.3em;
margin: 0.3em;
background: linear-gradient(white, white);
border: none;
cursor: pointer;
font-size: 17px;
`;

const AppLoading = styled.text`
font-family: "Bitcount Grid Single", system-ui;
color: #000000ff;
`;

const AppError = styled.text`
font-family: "Bitcount Grid Single", system-ui;
color: #000000ff;
font-size: 20px;
`;
const AppNotFound = styled.text`
font-family: "Bitcount Grid Single", system-ui;
color: #f20d0dff;
font-size: 20px;
`;
const AppResults = styled.text`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;
const AppSong = styled.text`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;

const AppArtist = styled.text`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`

const AppAlbum = styled.text`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;

const AppLink = styled(Link)`
font-family: "Bitcount Grid Single", system-ui; 
font-size: 20px;
color: rgba(0, 0, 0, 1);
padding: 0.5em;
margin: 0.5em;
display: flex;
`;

const AppImg = styled.img`
padding: 0.5em;
margin: 0.5em;
box-shadow: 0 10px 10px rgba(0, 0, 0, 0.3);
`;


export {
    AppInput,
    AppButton,
    AppLoading,
    AppError,
    AppNotFound,
    AppResults,
    AppSong,
    AppArtist,
    AppAlbum,
    AppLink,
    AppImg
}