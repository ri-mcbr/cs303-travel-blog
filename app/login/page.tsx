// Riley
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import {
    StyledAuthContainer,
    StyledAuthCard,
    StyledHeading,
    StyledDescription,
    StyledForm,
    StyledFormGroup,
    StyledLabel,
    StyledInput,
    StyledSubmitButton,
    StyledErrorMessage,
    StyledFooterText,
    StyledAuthLink
} from "@/app/components/styled-components/styledComponents";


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

            router.push("/dashboard");
            router.refresh();

        } catch {
            setError("Error. Try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <StyledAuthContainer>
            <StyledAuthCard>
                <StyledHeading>
                    Welcome Back
                </StyledHeading>
                <StyledDescription>
                    Log in to access your travel blog.
                </StyledDescription>
                <StyledForm onSubmit={handleSubmit}>
                    <StyledFormGroup>
                        <StyledLabel htmlFor="email">
                            Email Address
                        </StyledLabel>
                        <StyledInput
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            autoComplete="email"
                            required
                        />
                    </StyledFormGroup>
                    <StyledFormGroup>
                        <StyledLabel htmlFor="password">
                            Password
                        </StyledLabel>
                        <StyledInput
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="current-password"
                            required
                        />
                    </StyledFormGroup>
                    {error && (
                        <StyledErrorMessage role="alert">
                            {error}
                        </StyledErrorMessage>
                    )}
                    <StyledSubmitButton
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging In..." : "Log In"}
                    </StyledSubmitButton>
                </StyledForm>
                <StyledFooterText>
                    Don&apos;t have an account?{" "}
                    <StyledAuthLink as={Link} href="/register">
                        Register
                    </StyledAuthLink>
                </StyledFooterText>
            </StyledAuthCard>
        </StyledAuthContainer>
    );
}