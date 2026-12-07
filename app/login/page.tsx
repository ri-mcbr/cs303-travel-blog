// written by Riley
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import * as styled from "@/components/styled-components/styledComponents";

// login logic using better-auth, and rerouting logic for various circumstances

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const result = await authClient.signIn.email({
                email: email.trim(),
                password: password
            });

            if (result.error) {
                setError(result.error.message || "Unable to log in.");
                return;
            }

            router.push("/map");
            router.refresh();

        } catch {
            setError("Error. Try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <styled.StyledAuthContainer>
            <styled.StyledAuthCard>
                <styled.StyledHeading>
                    Welcome Back
                </styled.StyledHeading>
                <styled.StyledDescription>
                    Log in to access your travel blog.
                </styled.StyledDescription>
                <styled.StyledForm onSubmit={handleSubmit}>
                    <styled.StyledFormGroup>
                        <styled.StyledLabel htmlFor="email">
                            Email Address
                        </styled.StyledLabel>
                        <styled.StyledInput
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            autoComplete="email"
                            required
                        />
                    </styled.StyledFormGroup>
                    <styled.StyledFormGroup>
                        <styled.StyledLabel htmlFor="password">
                            Password
                        </styled.StyledLabel>
                        <styled.StyledInput
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="current-password"
                            required
                        />
                    </styled.StyledFormGroup>
                    {error && (
                        <styled.StyledErrorMessage role="alert">
                            {error}
                        </styled.StyledErrorMessage>
                    )}
                    <styled.StyledSubmitButton
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging In..." : "Log In"}
                    </styled.StyledSubmitButton>
                </styled.StyledForm>
                <styled.StyledFooterText>
                    Don&apos;t have an account?{" "}
                    <styled.StyledAuthLink as={Link} href="/register">
                        Register
                    </styled.StyledAuthLink>
                </styled.StyledFooterText>
            </styled.StyledAuthCard>
        </styled.StyledAuthContainer>
    );
}