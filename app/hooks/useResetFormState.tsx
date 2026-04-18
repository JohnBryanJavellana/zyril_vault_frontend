import { SetStateAction } from "react";

export default function useResetFormState() {
    const resetFormState = (formState: object, setter: SetStateAction<any>) => {
        return Object.keys(formState).forEach(key => setter((prev: any) => ({
            ...prev,
            [key]: ''
        })));
    };

    return { resetFormState };
}