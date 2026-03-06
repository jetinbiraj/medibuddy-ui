import {useEffect, useRef, useState} from "react";
import {NavLink} from "react-router-dom";

import {Box, Button, Stack, Typography, IconButton} from "@mui/material";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";

import slides from "../consts/LandingPageSlides"

export default function LandingPage() {

    const [current, setCurrent] = useState(0);
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const slide = slides[current];

    useEffect(() => {
        const video = videoRef.current;

        if (!video) {
            return;
        }

        video.load();
        video.play().catch(() => {

        });
    }, [current]);

    const handleEnded = () => {
        setCurrent((prev) => (prev + 1) % slides.length);
    }

    const handlePrev = () => {
        setCurrent((prev) => prev === 0 ? 2 : prev - 1)
    }

    const handleNext = () => {
        handleEnded()
    }

    return (

        <Box>
            <video
                ref={videoRef}
                muted
                autoPlay
                playsInline
                onEnded={handleEnded}
                style={{
                    width: "100%",
                }}
            >
                <source src={slide.video} type="video/mp4"/>

            </video>

            <Box
                sx={{
                    position: "fixed",
                }}
            >
                Hello
            </Box>
        </Box>

    )
}
