"use client";

import useMessageResponse from "@/app/hooks/useMessageResponse";
import GuestCardHeader from "../component/GuestCardHeader";
import { Box, Button, CardContent, CircularProgress, FormControl, IconButton, OutlinedInput, Tooltip, Typography } from "@mui/material";
import { SubmitEvent, useState } from "react";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useRouter } from "next/navigation";
import axios from "axios";
import useBackendURLEndpoint from "@/app/hooks/useBackendURLEndpoint";

export default function ForgotPassword() {
    const [email, setEmail] = useState<string>('');
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const { MessageResponse, setMessage, setSeverity } = useMessageResponse();
    const { endpointWithApiPort } = useBackendURLEndpoint();
    const navigate = useRouter();

    const isButtonDisabled = !email || isSubmitting;

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isButtonDisabled) return;

        try {
            setIsSubmitting(true);

            await axios.post(`${endpointWithApiPort}/submit-email`, {
                email: email
            }).then((response) => {
                setSeverity('success');
                setMessage(response.data.message);

                setEmail('');
            });
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setSeverity('error');
                setMessage(error.response?.data.message);
            }
        } finally {
            setIsSubmitting(false);
        }
    }


    return <>
        <GuestCardHeader
            headerTitle="Forgot Password"
            messageReturn={<MessageResponse sx={{ mb: 1.5 }} />}
            children={
                <CardContent sx={{ p: 5 }} component="form" onSubmit={handleSubmit}>
                    <IconButton disabled={isSubmitting} onClick={() => navigate.push('/')}>
                        <ArrowBackIcon color='inherit' />
                    </IconButton>

                    <Typography sx={{ textAlign: 'center', fontSize: 14, mt: 3 }} color="textSecondary">
                        Enter the email address associated with your account and we'll send you a link to reset your password.
                    </Typography>

                    <Typography sx={{ mt: 3 }}>Email address</Typography>

                    <FormControl fullWidth size="small" margin="dense">
                        <OutlinedInput
                            id="email"
                            type="email"
                            disabled={isSubmitting}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </FormControl>

                    <Button type="submit" color="success" variant="contained" sx={{ mt: 3, cursor: isButtonDisabled ? 'not-allowed' : 'default' }} fullWidth>
                        {
                            isSubmitting
                                ? <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <CircularProgress color="inherit" size={15} sx={{ mr: 1 }} /> Please wait..
                                </Box> : <>Submit Email</>
                        }
                    </Button>
                </CardContent>
            }
        />
    </>
}