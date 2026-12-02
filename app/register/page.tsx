// Riley
"use client";

import { useState } from "react";
import type React from "react";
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
                    Create Account
                </StyledHeading>
                <StyledDescription>
                    Start sharing your travel experiences.
                </StyledDescription>
                <StyledForm onSubmit={handleSubmit}>
                    <StyledFormGroup>
                        <StyledLabel htmlFor="name">
                            Full Name
                        </StyledLabel>
                        <StyledInput
                            id="name"
                            type="text"
                            placeholder="Your name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            autoComplete="name"
                            required
                        />
                    </StyledFormGroup>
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
                            placeholder="At least 8 characters"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />
                    </StyledFormGroup>
                    <StyledFormGroup>
                        <StyledLabel htmlFor="confirmPassword">
                            Confirm Password
                        </StyledLabel>
                        <StyledInput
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
                        {loading ? "Creating Account..." : "Create Account"}
                    </StyledSubmitButton>
                </StyledForm>
                <StyledFooterText>
                    Already have an account?{" "}
                    <StyledAuthLink as={Link} href="/login">
                        Log In
                    </StyledAuthLink>
                </StyledFooterText>
            </StyledAuthCard>
        </StyledAuthContainer>
    );
}