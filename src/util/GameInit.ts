export type Color = "yellow" | "green" | "blue" | "purple";

export type BoardConfig = {
    [color in Color]: {
        answer: string;
        blocks: string[];
    };
};

export const DEFAULT_STATE = {
    yellow: {
        answer: "Sorte von Bären",
        blocks: ["Panda", "Braun", "Wasch", "Eis"],
    },
    green: {
        answer: "Teile eines Autos",
        blocks: ["das Rad", "das Fenster", "der Spiegel", "der Motor"],
    },
    blue: {
        answer: "N-Nomen",
        blocks: ["der Junge", "der Kunde", "der Mensch", "der Journalist"],
    },
    purple: {
        answer: "Wörter mit auf",
        blocks: ["Zug", "Stieg", "Bau", "Gabe"],
    },
};

function getConfigFromUrl(): BoardConfig | null {
    const urlParams = new URLSearchParams(window.location.search);
    const configParam = urlParams.get("config");

    if (!configParam) {
        return null;
    }

    // Parse from Base-64 & return
    return JSON.parse(atob(configParam)) as BoardConfig;
}

export function getUrlParamFromConfig(config: BoardConfig): string {
    return btoa(JSON.stringify(config));
}

export function getBoardConfig(): BoardConfig {
    return getConfigFromUrl() ?? DEFAULT_STATE;
}
