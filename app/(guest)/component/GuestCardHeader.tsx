import useDetectMobileViewPort from "@/app/hooks/useDetectMobileViewPort";
import { Box, Card, Typography } from "@mui/material"
import Image from "next/image";

interface GuestCardHeaderProps {
    headerTitle: string,
    messageReturn: React.ReactNode,
    children: React.ReactNode
}

export default function GuestCardHeader({ headerTitle, messageReturn, children }: GuestCardHeaderProps) {
    const isMobile = useDetectMobileViewPort();
    const version = process.env.NEXT_PUBLIC_APP_VERSION;
    const hash = process.env.NEXT_PUBLIC_COMMIT_SHA;

    return <Box sx={{ userSelect: 'none' }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Image src={'/vault-icon-big.png'} alt="icon" priority width={80} height={80} />
            <Typography variant="h6" sx={{ mt: 2, fontWeight: 'bold' }}>{headerTitle}</Typography>
        </Box>

        <Box sx={{ mx: isMobile ? 0 : 4 }}>
            {messageReturn}

            <Card variant={isMobile ? undefined : 'outlined'} elevation={isMobile ? 0 : 12} sx={{ borderRadius: isMobile ? 0 : 2 }}>
                {children}
            </Card>

            <Box sx={{ textAlign: 'center', my: 2 }}>
                <Typography color="textSecondary" variant="overline">Version {version}</Typography>
            </Box>
        </Box>
    </Box>
}