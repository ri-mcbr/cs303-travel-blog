// Riley
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
    StyledDashboardContainer,
    StyledDashboardCard,
    StyledDashboardHeading,
    StyledDescription,
    StyledSectionHeading
} from "@/app/components/styled-components/styledComponents";

// displays authenticated user's dashboard
export default async function DashboardPage() {

    // retrieves current user's session
    const session = await auth.api.getSession({
        headers: await headers()
    });
    // reroute if not logged in
    if (!session) {
        redirect("/login");
    }

    return (
        <StyledDashboardContainer>
            <StyledDashboardCard>
                <StyledDashboardHeading>
                    Welcome, {session.user.name}
                </StyledDashboardHeading>
                <StyledDescription>
                    You are logged in.
                </StyledDescription>
                <StyledSectionHeading>
                    Travel Dashboard
                </StyledSectionHeading>
                <StyledDescription>
                    The travel blog dashboard should appear here.
                </StyledDescription>
            </StyledDashboardCard>
        </StyledDashboardContainer>
    );
}