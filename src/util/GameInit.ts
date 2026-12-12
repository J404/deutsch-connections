export type Color = "yellow" | "green" | "blue" | "purple";

export type BoardConfig = {
    [color in Color]: {
        answer: string;
        blocks: Block[];
    };
};

interface Block {
    label: string;
    id: string;
}

export const DEFAULT_STATE = {
    yellow: {
        answer: "Sorte von Bären",
        blocks: [
            { label: "Panda", id: crypto.randomUUID() },
            { label: "Braun", id: crypto.randomUUID() },
            { label: "Wasch", id: crypto.randomUUID() },
            { label: "Eis", id: crypto.randomUUID() },
        ],
    },
    green: {
        answer: "Teile eines Autos",
        blocks: [
            { label: "das Rad", id: crypto.randomUUID() },
            { label: "das Fenster", id: crypto.randomUUID() },
            { label: "der Spiegel", id: crypto.randomUUID() },
            { label: "der Motor", id: crypto.randomUUID() },
        ],
    },
    blue: {
        answer: "N-Nomen",
        blocks: [
            { label: "der Junge", id: crypto.randomUUID() },
            { label: "der Kunde", id: crypto.randomUUID() },
            { label: "der Mensch", id: crypto.randomUUID() },
            { label: "der Journalist", id: crypto.randomUUID() },
        ],
    },
    purple: {
        answer: "Wörter mit auf",
        blocks: [
            { label: "Zug", id: crypto.randomUUID() },
            { label: "Stieg", id: crypto.randomUUID() },
            { label: "Bau", id: crypto.randomUUID() },
            { label: "Gabe", id: crypto.randomUUID() },
        ],
    },
};

const CONFIG_URL_PARAM = "config";

function getConfigFromUrl(): BoardConfig | null {
    const urlParams = new URLSearchParams(window.location.search);
    const configParam = urlParams.get(CONFIG_URL_PARAM);

    if (!configParam) {
        return null;
    }

    // Parse from Base-64 & return
    return JSON.parse(atob(configParam)) as BoardConfig;
}

export function getShareUrl(config: BoardConfig): string {
    const base64Config = btoa(JSON.stringify(config));
    const host = window.location.hostname;
    const port = window.location.port;
    const protocol = window.location.protocol;

    const url = new URL(`${protocol}//${host}${port ? ":" + port : ""}`);
    url.searchParams.set(CONFIG_URL_PARAM, base64Config);
    return url.toString();
}

export function getBoardConfig(): BoardConfig {
    return getConfigFromUrl() ?? DEFAULT_STATE;
}
