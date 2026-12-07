// written by Riley
"use client";

import { useState } from "react";
import type React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import * as styled from "@/components/styled-components/styledComponents";

// account creation via better-auth & checking issues w usr/pwd
export default function RegisterPage() {

    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // validate registration info --> make user account
    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");

        if (password.length < 8) {
            setError("Password needs at least 8 characters.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const result = await authClient.signUp.email({
                name: name.trim(),
                email: email.trim(),
                password: password
            });

            if (result.error) {
                setError(
                    result.error.message || "Unable to create your account. Look for anything that may be causing an issue."
                );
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
                    Create Account
                </styled.StyledHeading>
                <styled.StyledDescription>
                    Start sharing your travel experiences.
                </styled.StyledDescription>
                <styled.StyledForm onSubmit={handleSubmit}>
                    <styled.StyledFormGroup>
                        <styled.StyledLabel htmlFor="name">
                            Full Name
                        </styled.StyledLabel>
                        <styled.StyledInput
                            id="name"
                            type="text"
                            placeholder="Your name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            autoComplete="name"
                            required
                        />
                    </styled.StyledFormGroup>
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
                            placeholder="At least 8 characters"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />
                    </styled.StyledFormGroup>
                    <styled.StyledFormGroup>
                        <styled.StyledLabel htmlFor="confirmPassword">
                            Confirm Password
                        </styled.StyledLabel>
                        <styled.StyledInput
                            id="confirmPassword"
                            type="password"
                            placeholder="Re-enter your password"
                            value={confirmPassword}
                            onChange={(event) =>
                                setConfirmPassword(event.target.value)
                            }
                            autoComplete="new-password"
                            minLength={8}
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
                        {loading ? "Creating Account..." : "Create Account"}
                    </styled.StyledSubmitButton>
                </styled.StyledForm>
                <styled.StyledFooterText>
                    Already have an account?{" "}
                    <styled.StyledAuthLink as={Link} href="/login">
                        Log In
                    </styled.StyledAuthLink>
                </styled.StyledFooterText>
            </styled.StyledAuthCard>
        </styled.StyledAuthContainer>
    );
}