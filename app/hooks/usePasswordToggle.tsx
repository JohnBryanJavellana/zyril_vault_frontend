'use client';

import { useState } from "react";

type InputType = 'text' | 'password';

export default function usePasswordToggle() {
    const [type, setType] = useState<InputType>('password');

    const toggle = () => {
        setType(type === 'password' ? 'text' : 'password');
    };

    return { type, toggle };
}