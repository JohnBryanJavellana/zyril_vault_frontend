'use client';

import { Alert, AlertProps, IconButton, SxProps } from "@mui/material"
import { useState } from "react";
import { CloseOutlined } from '@mui/icons-material';

interface MessageResponseProps {
    sx?: SxProps
}

export default function useMessageResponse() {
    const [message, setMessage] = useState<string | null>(null);
    const [severity, setSeverity] = useState<AlertProps["severity"]>('success');

    const MessageResponse = ({ sx }: MessageResponseProps) => {
        return message !== null ? <Alert severity={severity} sx={sx} action={
            <IconButton aria-label="close" color="inherit" size="small" onClick={() => setMessage(null)}>
                <CloseOutlined fontSize="inherit" />
            </IconButton>
        }>
            {message}
        </Alert> : <></>
    }

    return { MessageResponse, setMessage, setSeverity };
}