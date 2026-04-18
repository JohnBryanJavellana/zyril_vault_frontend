import { Box, Container } from "@mui/material";
import './guest.css';

export default function GuestLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
            <Container disableGutters maxWidth="sm">
                {children}
            </Container>
        </Box>
    );
}