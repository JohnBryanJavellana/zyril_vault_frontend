export default function useSystemWebToken() {
    const getToken = (name: string) => localStorage.getItem(name);
    const setToken = (name: string, value: string) => localStorage.setItem(name, value);
    const removeToken = (name: string = '') => name.length > 0 ? localStorage.removeItem(name) : localStorage.clear();

    return { getToken, setToken, removeToken };
}