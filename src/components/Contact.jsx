import {Box, Container, Link, Stack, Typography} from "@mui/material";

export default function Contact() {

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
                        Contact Us
                    </Typography>

                    <Typography variant="body1">
                        Start working with us today. To get added as a doctor please email your details to the following
                        admin email.
                    </Typography>

                    <Box component="ul" sx={{pl: 3}}>
                        <Typography component="li">

                            <Link href="mailto:birajdarjk1106@gmail.com">
                                birajdarjk1106@gmail.com
                            </Link>

                        </Typography>
                    </Box>
                </Stack>
            </Container>
        </Box>
    )
}
