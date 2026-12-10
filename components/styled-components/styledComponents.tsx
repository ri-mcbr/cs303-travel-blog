// written by Riley
// big style file for styled-components. Any changes to styling should be made here.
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
    width: auto;
    text-wrap: nowrap;
    margin: 1vw;

    @media (max-width: 600px) {
        display: none;
    }
`;


// Basic components

export const StyledAuthContainer = styled.main`
    display: flex;
    flex: 1;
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

export const StyledHeading2 = styled.h2`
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
        border-color: darkslategray;
        box-shadow: 0 0 0 0.2vw gray;
    }
`;

export const StyledSubmitButton = styled.button`
    width: 100%;
    padding: 0.9vw;
    border: none;
    border-radius: 0.5vw;
    background-color: darkslategray;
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
    display: flex;
    flex-direction: column;
    height: 100vh;
    flex: 1;

    color: black;
    background: repeating-conic-gradient(
            from 45deg,
            #eaf8dd 0% 25%,
            #ddf4d8 0% 50%
    );
    background-size: 32px 32px;
`;

export const StyledMapBody = styled.div`
    display: flex;
    flex-direction: column;
    height: 100vh;
    flex: 1;

    color: black;
    background: repeating-conic-gradient(
            from 45deg,
            #eaf8dd 0% 25%,
            #ddf4d8 0% 50%
    );
    background-size: 32px 32px;
`;

// General layout

export const StyledPageContainer = styled.main`
	display: flex;
	flex-direction: column;
	gap: 1.5vw;
	padding: 2vw 6%;
	color: darkslategray;
	font-size: calc(10px + 0.5vw);
`;

export const StyledSection = styled.section`
	display: flex;
	flex-direction: column;
	gap: 1.5vw;
	color: darkslategray;
	font-size: calc(10px + 0.5vw);
`;

export const StyledCard = styled.section`
	display: flex;
	flex-direction: column;
	gap: calc(4px + 0.3vw);
	padding: calc(12px + 1vw);
	background-color: #ffffffaa;
	border: 1px solid #e5e7eb;
	border-radius: 1vw;
	box-shadow: 0 0.2vw 0.6vw rgba(0, 0, 0, 0.04);

	& h2 {
		font-size: calc(14px + 0.6vw);
		color: darkslategray;
	}

	& p {
		color: darkslategray;
	}
`;


// Shared buttons

export const StyledButton = styled.button`
	padding: calc(6px + 0.3vw) calc(12px + 0.5vw);
	border: none;
	border-radius: 0.5vw;
	background-color: darkslategray;
	color: white;
	font-size: calc(10px + 0.5vw);
	cursor: pointer;

	&:hover {
		background-color: teal;
	}

	&:disabled {
		cursor: not-allowed;
		opacity: 0.5;
	}
`;

export const StyledDangerButton = styled(StyledButton)`
	background-color: #991b1b;

	&:hover {
		background-color: #b91c1c;
	}
`;

export const StyledSecondaryButton = styled(StyledButton)`
	background-color: darkslategray;

	&:hover {
		background-color: teal;
	}
`;


// Shared form elements

export const StyledFieldLabel = styled.label`
	display: flex;
	flex-direction: column;
	gap: 0.5vw;
	font-size: calc(10px + 0.5vw);
	font-weight: bold;
	color: darkslategray;
`;

export const StyledFieldInput = styled.input`
	width: 100%;
	padding: 0.85vw 1vw;
	border: 1px solid gray;
	border-radius: 0.5vw;
	background-color: white;
	color: darkslategray;
	font-size: calc(10px + 0.5vw);
	outline: none;

	&:focus {
		border-color: darkslategray;
		box-shadow: 0 0 0 0.2vw gray;
	}

	&:disabled {
		cursor: not-allowed;
		opacity: 0.5;
	}
`;

export const StyledFieldSelect = styled.select`
	width: 100%;
	padding: 0.85vw 1vw;
	border: 1px solid gray;
	border-radius: 0.5vw;
	background-color: white;
	color: darkslategray;
	font-size: calc(10px + 0.5vw);
	outline: none;

	&:focus {
		border-color: darkslategray;
		box-shadow: 0 0 0 0.2vw gray;
	}
`;

export const StyledFieldTextarea = styled.textarea`
	width: 100%;
	padding: 0.85vw 1vw;
	border: 1px solid gray;
	border-radius: 0.5vw;
	background-color: white;
	color: darkslategray;
	font-size: calc(10px + 0.5vw);
	outline: none;
	resize: vertical;

	&:focus {
		border-color: darkslategray;
		box-shadow: 0 0 0 0.2vw gray;
	}
`;

export const StyledFormRow = styled.div`
	display: flex;
	flex-direction: row;
	flex-wrap: wrap;
	gap: 1.25vw;

	& > * {
		flex: 1;
	}
`;

export const StyledFormError = styled.p`
	margin: 0;
	padding: 0.8vw;
	border-radius: 0.5vw;
	background-color: #ffffffaa;
	color: #b91c1c;
	font-size: calc(10px + 0.5vw);
`;


// Popup editors

export const StyledEditorOverlay = styled.div`
	position: fixed;
	top: 0;
	left: 0;
	z-index: 2000;
	display: flex;
	justify-content: center;
	align-items: center;
	width: 100%;
	height: 100%;
	padding: 2vw;
	background-color: rgba(0, 0, 0, 0.5);
	font-size: calc(10px + 0.5vw);

	& section {
		display: flex;
		flex-direction: column;
		gap: 1vw;
		width: 100%;
		max-width: 40vw;
		max-height: 90vh;
		overflow-y: auto;
		padding: calc(14px + 1.5vw);
		background-color: #ffffff;
		border: 1px solid #e5e7eb;
		border-radius: 1vw;
		box-shadow: 0 0.2vw 0.6vw rgba(0, 0, 0, 0.1);
	}

	& h2 {
		margin: 0 0 0.5vw;
		font-size: calc(14px + 0.8vw);
		color: darkslategray;
	}

	& form {
		display: flex;
		flex-direction: column;
		gap: calc(6px + 0.5vw);
	}

	& label {
		font-weight: bold;
		color: darkslategray;
	}

	& input,
	& textarea,
	& select {
		width: 100%;
		padding: calc(5px + 0.4vw);
		border: 1px solid gray;
		border-radius: 0.5vw;
		font-size: calc(10px + 0.5vw);
		color: darkslategray;
	}

	& input:focus,
	& textarea:focus,
	& select:focus {
		outline: none;
		border-color: darkslategray;
		box-shadow: 0 0 0 0.2vw gray;
	}

	& input[type="color"] {
		height: 3vw;
		padding: 0.2vw;
		cursor: pointer;
	}

	/* the real file box is hidden, its label is styled as the button instead */
	& input[type="file"] {
		display: none;
	}

	& label[for="photos"] {
		align-self: flex-start;
		padding: calc(6px + 0.3vw) calc(12px + 0.5vw);
		border-radius: 0.5vw;
		background-color: darkslategray;
		color: white;
		cursor: pointer;

		&:hover {
			background-color: teal;
		}
	}

	& textarea {
		resize: vertical;
	}

	& ul {
		display: flex;
		flex-wrap: wrap;
		gap: calc(6px + 0.5vw);
		padding: 0;
		list-style: none;
	}

	& li {
		display: flex;
		flex-direction: column;
		gap: 4px;
		width: 8vw;
	}

	& img {
		max-width: 100%;
		height: 6vw;
		object-fit: cover;
		border-radius: 0.5vw;
	}

	& button {
		padding: calc(6px + 0.3vw);
		border: none;
		border-radius: 0.5vw;
		background-color: darkslategray;
		color: white;
		font-size: calc(10px + 0.5vw);
		cursor: pointer;

		&:hover {
			background-color: teal;
		}

		&:disabled {
			cursor: not-allowed;
			opacity: 0.5;
		}
	}

	& p[role="alert"] {
		color: #b91c1c;
	}

	@media screen and (max-width: 600px) {
		padding: 0;

		& section {
			max-width: 100%;
			max-height: 100vh;
			border-radius: 0;
		}
	}
`;


// Collection components

export const StyledCollectionActions = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: calc(6px + 0.5vw);
`;

export const StyledCollectionHeading = styled.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 0.75vw;

	& h2 {
		margin: 0;
	}
`;

export const StyledCollectionColor = styled.span`
	width: 1.2vw;
	height: 1.2vw;
	flex-shrink: 0;
	border: 1px solid gray;
	border-radius: 50%;
`;

export const StyledEmptyMessage = styled.p`
	width: 100%;
	margin: 0;
	text-align: center;
	color: lightslategray;
	font-size: calc(10px + 0.5vw);
`;


// Entry components

export const StyledEntries = styled.ul`
	display: flex;
	flex-direction: column;
	gap: 1.5vw;
	padding: 0;
	list-style: none;
`;

export const StyledEntry = styled(StyledCard).attrs({
    as: "li",
})``;

export const StyledEntryMeta = styled.p`
	margin: 0;
	color: lightslategray;
	font-size: calc(10px + 0.5vw);
`;

export const StyledEntryActions = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: calc(6px + 0.5vw);
`;

export const StyledPopupForm = styled.form`
	display: flex;
	flex-direction: column;
	gap: 1.25vw;
	width: 100%;
	padding: 1.5vw;
	background-color: #ffffffaa;
	border: 1px solid #e5e7eb;
	border-radius: 1vw;
`;

export const StyledPopupRow = styled.div`
	display: flex;
	flex-direction: row;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 1.25vw;

	& > label {
		flex: 1;
	}
`;


// Search

export const StyledSearchForm = styled.form`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: calc(6px + 0.5vw);
	margin-bottom: 2vw;
	padding: calc(10px + 1vw);
	background-color: #ffffffaa;
	border: 1px solid #e5e7eb;
	border-radius: 1vw;
	font-size: calc(10px + 0.5vw);

	& label {
		font-weight: bold;
		color: darkslategray;
	}

	& input {
		padding: calc(4px + 0.3vw);
		border: 1px solid gray;
		border-radius: 0.5vw;
		background-color: white;
		color: darkslategray;
	}

	& input:focus {
		outline: none;
		border-color: darkslategray;
		box-shadow: 0 0 0 0.2vw gray;
	}

	& button {
		padding: calc(4px + 0.3vw) calc(10px + 0.5vw);
		border: none;
		border-radius: 0.5vw;
		background-color: darkslategray;
		color: white;
		cursor: pointer;

		&:hover {
			background-color: teal;
		}
	}

	& a {
		color: teal;
		font-weight: bold;
		text-decoration: none;

		&:hover {
			text-decoration: underline;
		}
	}
`;


// Collection visibility panel

export const StyledVisibilityPanel = styled.div`
	display: flex;
	flex-direction: column;
	gap: 1vw;
	width: 100%;
`;

export const StyledVisibilityList = styled.div`
	display: flex;
	flex-direction: column;
	gap: 0.75vw;
	overflow-y: auto;
	padding-right: 0.5vw;
`;

export const StyledVisibilityItem = styled.label`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 0.75vw;
	width: 100%;
	cursor: pointer;

	& input {
		width: 1.2vw;
		height: 1.2vw;
		flex-shrink: 0;
		cursor: pointer;
	}

	& p {
		overflow: hidden;
		margin: 0;
		color: darkslategray;
		font-size: calc(10px + 0.5vw);
		text-overflow: ellipsis;
		white-space: nowrap;
	}
`;

export const StyledVisibilityButton = styled.button`
	width: 100%;
	padding: 0.6vw;
	border: none;
	border-radius: 0.5vw;
	background-color: darkslategray;
	color: white;
	font-size: calc(10px + 0.5vw);
	cursor: pointer;

	&:hover {
		background-color: teal;
	}
`;


// Photo display

export const StyledEntryPhotos = styled.div`
	display: flex;
	flex-direction: row;
	flex-wrap: nowrap;
	gap: 0.5vw;
	overflow-x: auto;
	padding: 0.5vw 0;

	& img {
		width: auto;
		height: 6vw;
		padding: 0.2vw;
		border: 1px solid #e5e7eb;
		border-radius: 0.5vw;
		object-fit: cover;
	}
`;


// Map popup

export const StyledMapPopup = styled.div`
	display: flex;
	flex-direction: column;
	gap: 1vw;
	color: darkslategray;
	font-size: calc(10px + 0.5vw);

	&& h2 {
		margin: 0;
		font-size: calc(14px + 0.6vw);
		color: darkslategray;
	}

	&& p {
		margin: 0;
		color: darkslategray;
	}

	& button {
		padding: calc(5px + 0.3vw) calc(10px + 0.5vw);
		border: none;
		border-radius: 0.5vw;
		background-color: darkslategray;
		color: white;
		cursor: pointer;

		&:hover {
			background-color: teal;
		}
	}
`;

export const StyledMapPopupHeader = styled.div`
	display: flex;
	flex-direction: column;
	gap: 0.4vw;
	padding-bottom: 1vw;
	border-bottom: 1px solid #e5e7eb;
`;

export const StyledMapPopupEntries = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    overflow-y: auto;
`

export const StyledMapPopupEntry = styled.div`
	display: flex;
	flex-direction: column;
	gap: 0.75vw;
	padding-top: 1vw;
	border-top: 1px solid #e5e7eb;
`;

export const StyledMapPopupMeta = styled.div`
	display: flex;
	flex-direction: row;
	flex-wrap: wrap;
	gap: 0.75vw;

	& p {
		color: lightslategray;
	}
`;


// Map page layout

export const StyledMapPage = styled.div`
	display: flex;
	flex-direction: row;
	flex: 1;
	background-color: #eaf8dd;

	@media screen and (max-width: 600px) {
		flex-direction: column;
	}
`;

export const StyledMapSidebar = styled.aside`
	display: flex;
	flex-direction: column;
	gap: 1vw;
	flex: 1;
	max-width: 25%;
	padding: 1.5vw;
	background-color: #ffffffaa;
	border-right: 2px solid darkslategray;
	box-shadow: 0 0.2vw 0.6vw rgba(0, 0, 0, 0.08);

	@media screen and (max-width: 600px) {
        flex: none;
		max-height: 30vw;
		max-width: 100%;
		border-right: none;
		border-bottom: 2px solid darkslategray;
        overflow-y: auto;
	}
`;

export const StyledMapDivider = styled.span`
	display: block;
	margin: 0 1vw;
	border-top: 1px solid #e5e7eb;
`;

export const StyledMapContainer = styled.div`
	position: relative;
	display: flex;
	flex-direction: column;
	flex: 1;
	overflow: hidden;
	background-color: #ddf4d8;
`;


// Page headings

export const StyledPageHeading = styled.h1`
    margin: 0 0 1.5vw;
    font-size: calc(18px + 1vw);
    font-weight: bold;
    color: #111827;
`;

export const StyledSectionHeading = styled.h2`
    margin: 2vw 0 1vw;
    font-size: calc(14px + 0.8vw);
    font-weight: bold;
    color: darkslategray;
`;