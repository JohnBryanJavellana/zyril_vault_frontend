import { Box, Container } from "@mui/material";
import './guest.css';

export default function GuestLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            width: '100%'
        }}>
            <Container disableGutters maxWidth="sm">{children}</Container>
        </Box>
    );
}