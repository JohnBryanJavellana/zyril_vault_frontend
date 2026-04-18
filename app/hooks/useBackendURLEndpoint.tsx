export default function useBackendURLEndpoint() {
    const endpointWithApiPort = "http://192.168.255.127:8002/api";
    const endpointWithoutApiPort = "http://192.168.255.127:8002";

    return { endpointWithApiPort, endpointWithoutApiPort };
}