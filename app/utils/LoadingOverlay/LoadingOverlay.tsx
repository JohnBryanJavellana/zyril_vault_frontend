import './LoadingOverlay.css';

interface LoadingOverlayProps {
    variant: 'covered' | 'translucent'
}

export default function LoadingOverlay({ variant }: LoadingOverlayProps) {
    return <Component {...pageProps} />
}