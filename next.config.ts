import type { NextConfig } from "next";
import { execSync } from 'child_process';
import pkg from './package.json';

const getCommitHash = () => {
	try {
		return execSync('git rev-parse --short HEAD').toString().trim();
	} catch (e) {
		return process.env.VERCEL_GIT_COMMIT_SHA || 'no-git-info';
	}
};

const nextConfig: NextConfig = {
	env: {
		NEXT_PUBLIC_APP_VERSION: pkg.version,
		NEXT_PUBLIC_COMMIT_SHA: getCommitHash(),
	}
};

export default nextConfig;