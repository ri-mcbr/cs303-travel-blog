//Riley
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import {
    StyledHeader,
    StyledLogo,
    StyledNav,
    StyledNavLink,
    StyledSignOutButton,
    StyledUserName
} from "@/app/components/styled-components/styledComponents";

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
        <StyledHeader>
            <StyledLogo as={Link} href="/">
                Travel Blog
            </StyledLogo>
            <StyledNav>
                {/*ternary for navabr's displayed contents*/}
                {!isPending && (
                    session ? (
                        <>
                            <StyledNavLink as={Link} href="/dashboard">
                                Dashboard
                            </StyledNavLink>
                            {/* Added by Teague */}
                            <StyledNavLink as={Link} href="/entries">
                                Entries
                            </StyledNavLink>
                            <StyledUserName>
                                {session.user.name}
                            </StyledUserName>
                            <StyledSignOutButton
                                type="button"
                                onClick={handleSignOut}
                            >
                                Sign Out
                            </StyledSignOutButton>
                        </>
                    ) : (
                        <>
                            <StyledNavLink as={Link} href="/login">
                                Login
                            </StyledNavLink>

                            <StyledNavLink as={Link} href="/register">
                                Register
                            </StyledNavLink>
                        </>
                    )
                )}
            </StyledNav>
        </StyledHeader>
    );
}