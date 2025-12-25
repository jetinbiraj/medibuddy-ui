import {Box, Container, Typography, Stack, Link} from "@mui/material";

export default function About() {
    return (
        <Box
            sx={{
                minHeight: "100vh",
                py: 6,
            }}
        >
            <Container maxWidth="lg">
                <Stack spacing={3}>
                    <Typography variant="h4" fontWeight="bold">
                        About MediBuddy
                    </Typography>

                    <Typography variant="body1">
                        MediBuddy is a platform for booking consultations with specialist
                        doctors in your city. Patients can book appointments by selecting
                        available time slots provided by doctors.
                    </Typography>

                    <Typography variant="h6" fontWeight="bold">
                        Features
                    </Typography>

                    <Box component="ul" sx={{pl: 3}}>
                        <Typography component="li">Doctor & User registration and login</Typography>
                        <Typography component="li">Doctors can create appointment time slots</Typography>
                        <Typography component="li">Patients can book appointments</Typography>
                        <Typography component="li">Search specialist doctors by city</Typography>
                        <Typography component="li">
                            View doctor profiles and consultation details
                        </Typography>
                        <Typography component="li">Search blood donors in the city</Typography>
                        <Typography component="li">
                            Get blood donor contact information
                        </Typography>
                    </Box>

                    <Typography variant="body2" color="text.secondary" sx={{mt: 6}}>
                        Have feature suggestions? Write to us at{" "}
                        <Link href="mailto:birajdarjk1106@gmail.com">
                            birajdarjk1106@gmail.com
                        </Link>
                    </Typography>
                </Stack>
            </Container>
        </Box>
    );
}
