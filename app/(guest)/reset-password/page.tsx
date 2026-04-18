"use client";

import useMessageResponse from "@/app/hooks/useMessageResponse";
import GuestCardHeader from "../component/GuestCardHeader";
import { Box, Button, CardContent, CircularProgress, FormControl, IconButton, InputAdornment, OutlinedInput, Tooltip, Typography } from "@mui/material";
import { SubmitEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import useBackendURLEndpoint from "@/app/hooks/useBackendURLEndpoint";
import usePasswordToggle from "@/app/hooks/usePasswordToggle";
import { Visibility, VisibilityOff, ArrowBack } from '@mui/icons-material';
import useResetFormState from "@/app/hooks/useResetFormState";
import ReactPasswordChecklist from "react-password-checklist";

interface ResetPasswordProps {
    token: string,
    email: string,
    password: string,
    password_confirmation: string
}

export default function ForgotPassword() {
    const searchParams = useSearchParams();
    const [resetPasswordPayload, setResetPasswordPayload] = useState<ResetPasswordProps>({
        token: '',
        email: '',
        password: '',
        password_confirmation: ''
    });
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [isPasswordRuleValid, setIsPasswordRuleValid] = useState<boolean>(false);
    const { MessageResponse, setMessage, setSeverity } = useMessageResponse();
    const { endpointWithApiPort } = useBackendURLEndpoint();
    const { resetFormState } = useResetFormState();
    const navigate = useRouter();
    const { toggle, type } = usePasswordToggle();

    const isButtonDisabled = Object.values(resetPasswordPayload).some(value => value === '') || isSubmitting || !isPasswordRuleValid;

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (isButtonDisabled) return;

        try {
            setIsSubmitting(true);

            await axios.post(`${endpointWithApiPort}/reset-password`, resetPasswordPayload).then((response) => {
                setSeverity('success');
                setMessage(response.data.message);

                resetFormState(resetPasswordPayload, setResetPasswordPayload);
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

    useEffect(() => {
        if (searchParams.get('token')) {
            setResetPasswordPayload({
                ...resetPasswordPayload,
                token: searchParams.get('token') ?? '',
                email: searchParams.get('email') ?? ''
            });
        }
    }, [searchParams]);

    return <>
        <GuestCardHeader
            headerTitle="Reset Password"
            messageReturn={<MessageResponse sx={{ mb: 1.5 }} />}
            children={
                <CardContent sx={{ p: 5 }} component="form" onSubmit={handleSubmit}>
                    <IconButton disabled={isSubmitting} onClick={() => navigate.push('/')}>
                        <ArrowBack color='inherit' />
                    </IconButton>

                    <Typography sx={{ textAlign: 'center', fontSize: 14, mt: 3 }} color="textSecondary">
                        Enter a new password to reset your account. You'll use this password to log in.
                    </Typography>

                    <Box sx={{ my: 2, border: '1px dashed grey', px: 3, py: 1, background: '#F5F5DC' }}>
                        <ReactPasswordChecklist
                            rules={["minLength", "specialChar", "number", "capital", "match"]}
                            minLength={6}
                            valueAgain={resetPasswordPayload.password_confirmation}
                            value={resetPasswordPayload.password}
                            iconSize={10}
                            onChange={(isValid: boolean) => {
                                setIsPasswordRuleValid(isValid);
                            }}
                            style={{ fontSize: 13 }}
                        />
                    </Box>

                    <Typography sx={{ mt: 1 }}>New Password</Typography>

                    <FormControl fullWidth size="small" margin="dense">
                        <OutlinedInput
                            id="password"
                            disabled={isSubmitting}
                            type={type}
                            value={resetPasswordPayload.password}
                            onChange={(e) => setResetPasswordPayload({
                                ...resetPasswordPayload,
                                password: e.target.value
                            })}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton onClick={toggle} edge="end">
                                        {type === 'password' ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            }
                        />
                    </FormControl>

                    <Typography sx={{ mt: 1 }}>Confirm Password</Typography>

                    <FormControl fullWidth size="small" margin="dense">
                        <OutlinedInput
                            id="password_confirmation"
                            disabled={isSubmitting}
                            type={type}
                            value={resetPasswordPayload.password_confirmation}
                            onChange={(e) => setResetPasswordPayload({
                                ...resetPasswordPayload,
                                password_confirmation: e.target.value
                            })}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton onClick={toggle} edge="end">
                                        {type === 'password' ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            }
                        />
                    </FormControl>

                    <Button type="submit" color="success" variant="contained" sx={{ mt: 3, cursor: isButtonDisabled ? 'not-allowed' : 'default' }} fullWidth>
                        {
                            isSubmitting
                                ? <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <CircularProgress color="inherit" size={15} sx={{ mr: 1 }} /> Please wait..
                                </Box> : <>Reset Password</>
                        }
                    </Button>
                </CardContent>
            }
        />
    </>
}