import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";

const roboto = Roboto({
	variable: "--font-roboto",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Vault",
	description: "Verified Assets & Universal Lending Terminal",
	icons: {
		icon: 'vaul.ico'
	}
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${roboto.className}`}>
				<AppRouterCacheProvider>
					{children}
				</AppRouterCacheProvider>
			</body>
		</html>
	);
}
