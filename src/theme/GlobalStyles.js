import { createGlobalStyle } from "styled-components";
import reset from "styled-reset";

const GlobalStyle = createGlobalStyle`
${reset}
body {
    font-family ${props => props.theme.fonts.base};
}

AppText {
    text-decoration: none;

}
`

export default GlobalStyle;