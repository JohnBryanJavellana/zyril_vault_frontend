'use client';

import { useState, useEffect } from "react";

export default function useDetectMobileViewPort(breakpoint = 768) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkViewPort = () => {
            setIsMobile(window.innerWidth < breakpoint);
        };

        checkViewPort();

        window.addEventListener("resize", checkViewPort);
        return () => window.removeEventListener("resize", checkViewPort);
    }, [breakpoint]);

    return isMobile;
}