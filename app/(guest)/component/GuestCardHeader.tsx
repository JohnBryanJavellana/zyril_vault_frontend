import useDetectMobileViewPort from "@/app/hooks/useDetectMobileViewPort";
import { Box, Card, Typography } from "@mui/material"
import Image from "next/image"

interface GuestCardHeaderProps {
    headerTitle: string,
    messageReturn: React.ReactNode,
    children: React.ReactNode
}

export default function GuestCardHeader({ headerTitle, messageReturn, children }: GuestCardHeaderProps) {
    const isMobile = useDetectMobileViewPort();

    return <>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Image src={'/vault-icon-big.png'} alt="icon" priority width={80} height={80} />
            <Typography variant="h6" sx={{ mt: 2, fontWeight: 'bold' }}>{headerTitle}</Typography>
        </Box>

        <Box sx={{ mx: isMobile ? 0 : 4 }}>
            {messageReturn}

            <Card variant={isMobile ? undefined : 'outlined'} elevation={isMobile ? 0 : 12} sx={{ borderRadius: isMobile ? 0 : 2 }}>
                {children}
            </Card>
        </Box>
    </>
}