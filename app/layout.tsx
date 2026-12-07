import type { Metadata } from "next";
import React from "react";
import "./globals.css";

import Header from "../components/Header";

import * as styled from "../components/styled-components/styledComponents";


export const metadata: Metadata = {
    title: {
        default: "Travel Blog",
        template: "%s | Travel Blog"
    },
    description: "Share your travel experiences around the world."
};

export default function RootLayout({children}: Readonly<{ children: React.ReactNode; }>) {

    return (
        <html lang="en">
            <body>
                <styled.StyledBody>
                    <Header />
                    {children}
                </styled.StyledBody>
            </body>
        </html>
    );
}