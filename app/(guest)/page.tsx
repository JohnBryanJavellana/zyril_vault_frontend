"use client";

import { Box, Button, CardContent, CircularProgress, FormControl, IconButton, InputAdornment, OutlinedInput, Typography } from "@mui/material";
import { SubmitEvent, useState } from "react";
import usePasswordToggle from "../hooks/usePasswordToggle";
import { Visibility, VisibilityOff } from '@mui/icons-material';
import Link from "next/link";
import useBackendURLEndpoint from "../hooks/useBackendURLEndpoint";
import useResetFormState from "../hooks/useResetFormState";
import axios from "axios";
import useSystemWebToken from "../hooks/useSystemWebToken";
import useMessageResponse from "../hooks/useMessageResponse";
import GuestCardHeader from "./component/GuestCardHeader";

interface LoginCredentials {
	email: string,
	password: string
}

interface ReturnedCredentials {
	role: string,
	text: string,
	token: string
}

export default function Login() {
	const [loginCredentials, setLoginCredentials] = useState<LoginCredentials>({
		email: '',
		password: ''
	});
	const { toggle, type } = usePasswordToggle();
	const { resetFormState } = useResetFormState();
	const { endpointWithApiPort } = useBackendURLEndpoint();
	const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
	const { setToken } = useSystemWebToken();
	const { MessageResponse, setMessage, setSeverity } = useMessageResponse();

	const isButtonDisabled = Object.values(loginCredentials).some(value => value === '') || isSubmitting;

	const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (isButtonDisabled) return;

		try {
			setIsSubmitting(true);

			await axios.post(`${endpointWithApiPort}/login-user`, loginCredentials).then((response) => {
				resetFormState(loginCredentials, setLoginCredentials);

				const data = response.data.message as ReturnedCredentials;
				setToken('auth-token', data.token);
				setToken('auth-role', data.role);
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

	return (
		<>
			<GuestCardHeader
				headerTitle="Sign in to your account"
				messageReturn={<MessageResponse sx={{ mb: 1.5 }} />}
				children={
					<CardContent sx={{ p: 5 }} component="form" onSubmit={handleSubmit}>
						<Typography>Email address</Typography>

						<FormControl fullWidth size="small" margin="dense">
							<OutlinedInput
								id="email"
								disabled={isSubmitting}
								type="email"
								value={loginCredentials.email}
								onChange={(e) => setLoginCredentials({
									...loginCredentials,
									email: e.target.value
								})}
							/>
						</FormControl>

						<Typography sx={{ mt: 1 }}>Password</Typography>

						<FormControl fullWidth size="small" margin="dense">
							<OutlinedInput
								id="password"
								disabled={isSubmitting}
								type={type}
								value={loginCredentials.password}
								onChange={(e) => setLoginCredentials({
									...loginCredentials,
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

						<Typography sx={{ mt: 1, fontSize: 14 }} color="success">
							<Link href={"forgot-password"} as={"forgot-password"} style={{ textDecoration: 'none', color: 'inherit' }}>Forgot Password</Link>
						</Typography>

						<Button type="submit" color="success" variant="contained" sx={{ mt: 3, cursor: isButtonDisabled ? 'not-allowed' : 'default' }} fullWidth>
							{
								isSubmitting
									? <Box sx={{ display: 'flex', alignItems: 'center' }}>
										<CircularProgress color="inherit" size={15} sx={{ mr: 1 }} /> Please wait..
									</Box> : <>Sign in</>
							}
						</Button>
					</CardContent>
				}
			/>
		</>
	);
}
