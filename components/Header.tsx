// written by Riley
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import * as styled from "../components/styled-components/styledComponents";

export default function Header() {

    const router = useRouter();

    // current auth session
    const { data: session, isPending } = authClient.useSession();

    //sign out logic
    async function handleSignOut() {
        await authClient.signOut();
        router.push("/login");
        router.refresh();
    }

    return (
        <styled.StyledHeader>
            <styled.StyledLogo as={Link} href="/map">
                Travel Blog
            </styled.StyledLogo>
            <styled.StyledNav>
                {/*ternary for navabr's displayed contents*/}
                {!isPending && (
                    session ? (
                        <>
                            <styled.StyledNavLink as={Link} href="/map">
                                Map
                            </styled.StyledNavLink>
                            {/* Added by Teague */}
                            <styled.StyledNavLink as={Link} href="/entries">
                                Entries
                            </styled.StyledNavLink>
                            <styled.StyledUserName>
                                {session.user.name}
                            </styled.StyledUserName>
                            <styled.StyledSignOutButton
                                type="button"
                                onClick={handleSignOut}
                            >
                                Sign Out
                            </styled.StyledSignOutButton>
                        </>
                    ) : (
                        <>
                            <styled.StyledNavLink as={Link} href="/login">
                                Login
                            </styled.StyledNavLink>

                            <styled.StyledNavLink as={Link} href="/register">
                                Register
                            </styled.StyledNavLink>
                        </>
                    )
                )}
            </styled.StyledNav>
        </styled.StyledHeader>
    );
}