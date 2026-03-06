import {useState} from "react";
import {
    Box,
    Button,
    Container,
    TextField,
    Typography,
    CircularProgress,
} from "@mui/material";
import {useNavigate} from "react-router-dom";
import UserLoginAPI from "../service/UserLoginAPI";

export default function ForgotPassword() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const isValidEmail = (value) => {
        return /\S+@\S+\.\S+/.test(value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isValidEmail(email)) {
            setError("Email format should be abc@xyz.com");
            return;
        }

        setError("");
        setLoading(true);

        try {
            const response = await UserLoginAPI.generateToken(email);

            alert("Token has been sent to registered email");

            navigate("/enter-token", {
                state: {
                    email,
                    token: response.data,
                },
            });
        } catch (err) {
            alert("Invalid Email");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
            }}
        >
            <Container maxWidth="sm">
                <Typography variant="h5" align="center" gutterBottom>
                    Forgot Password?
                </Typography>

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{
                        mt: 3,
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                    }}
                >
                    <TextField
                        label="Registered Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={Boolean(error)}
                        helperText={error}
                        fullWidth
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <CircularProgress size={18} sx={{mr: 1}}/>
                                Submitting
                            </>
                        ) : (
                            "Submit"
                        )}
                    </Button>
                </Box>
            </Container>
        </Box>
    );
}
