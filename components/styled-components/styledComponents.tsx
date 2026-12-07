// written by Riley
// big style file for styled-components
import styled from "styled-components";


// Header components

export const StyledHeader = styled.header`
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 10vh;
    max-height: 10vh;
    padding: 0 6%;
    background-color: #ffffffaa;
    border-bottom: 3px solid darkslategrey;
`;

export const StyledLogo = styled.a`
    font-size: calc(12px + 0.5vw);
    font-weight: bold;
    color: #1f2937;
    text-decoration: none;
`;

export const StyledNav = styled.nav`
    display: flex;
    align-items: center;
    gap: 1.5%;
`;

export const StyledNavLink = styled.a`
    color: darkslategray;
    font-size: calc(10px + 0.5vw);
    font-weight: normal;
    text-decoration: none;
    margin: 1vw;

    &:hover {
        color: teal;
    }
`;

export const StyledSignOutButton = styled.button`
    padding: 0.6vw 1.1vw;
    margin: 1vw;
    border: none;
    border-radius: 0.5vw;
    background-color: #222;
    color: white;
    font-size: calc(10px + 0.5vw);
    cursor: pointer;
    text-wrap: nowrap;

    &:hover {
        background-color: darkslategray;
    }
`;

export const StyledUserName = styled.span`
    color: lightslategray;
    font-size: calc(10px + 0.5vw);

    @media (max-width: 600px) {
        display: none;
    }
`;


// Basic components

export const StyledAuthContainer = styled.main`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2vw 20%;
`;

export const StyledAuthCard = styled.section`
    width: 100%;
    padding: 2.5vw;
    background-color: #ffffffaa;
    border: 1px solid #e5e7eb;
    border-radius: 1vw;
    box-shadow: 0 0.2vw 0.6vw rgba(0, 0, 0, 0.04);
`;

export const StyledHeading = styled.h1`
    margin: 0;
    text-align: center;
    font-size: calc(10px + 0.5vw);
    font-weight: bold;
`;

export const StyledDescription = styled.p`
    margin: 0.75vw 0 2vw;
    text-align: center;
    color: #6b7280;
    font-size: calc(10px + 0.5vw);
`;

export const StyledForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1.25vw;
`;

export const StyledFormGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5vw;
`;

export const StyledLabel = styled.label`
    font-size: calc(10px + 0.5vw);
    font-weight: bolder;
    color: darkslategray;
`;

export const StyledInput = styled.input`
    width: 100%;
    padding: 0.85vw 1vw;
    border: 1px solid gray;
    border-radius: 0.5vw;
    font-size: calc(10px + 0.5vw);
    outline: none;

    &:focus {
        border-color: #111827;
        box-shadow: 0 0 0 0.2vw gray;
    }
`;

export const StyledSubmitButton = styled.button`
    width: 100%;
    padding: 0.9vw;
    border: none;
    border-radius: 0.5vw;
    background-color: #111827;
    color: white;
    font-size: calc(10px + 0.5vw);
    font-weight: bold;
    cursor: pointer;

    &:hover {
        background-color: teal;
    }

    &:disabled {
        cursor: not-allowed;
        opacity: 0.5;
    }
`;

export const StyledErrorMessage = styled.p`
    margin: 0;
    padding: 0.8vw;
    border-radius: 0.5vw;
    background-color: white;
    color: red;
    font-size: calc(10px + 0.5vw);
`;

export const StyledFooterText = styled.p`
    margin-top: 1.5vw;
    text-align: center;
    color: darkslategray;
    font-size: calc(10px + 0.5vw);
`;

export const StyledAuthLink = styled.a`
    color: teal;
    font-size: calc(10px + 0.5vw);
    font-weight: bold;
    text-decoration: none;

    &:hover {
        text-decoration: underline;
    }
`;

export const StyledBody = styled.div`
    height: 100vh;
    color: black;
    background: repeating-conic-gradient(from 45deg, #eaf8dd 0% 25%, #ddf4d8 0% 50%);
    background-size: 32px 32px;
    background-color: #d7e3ca;
`;


// Map

export const StyledDashboardContainer = styled.main`
    margin: 0 auto;
    padding: 2vw 10%;
`;

export const StyledDashboardCard = styled.section`
    padding: 2.5vw;
    background-color: #ffffffaa;
    border: 1px solid gray;
    border-radius: 1vw;
    box-shadow: 0 0.2vw 0.6vw rgba(0, 0, 0, 0.04);
`;

export const StyledDashboardHeading = styled.h1`
    margin: 0;
    font-size: calc(10px + 0.5vw);
    font-weight: bolder;
    color: #111827;
`;

export const StyledSectionHeading = styled.h2`
    margin: 2vw 0 0;
    padding-top: 1.5vw;
    border-top: 1px solid lightgray;
    font-size: calc(10px + 0.5vw);
    font-weight: bolder;
`;