import os from "os";
import path from "path";
import fs from "fs";

export type Config = {
    year: string;
    day: string;
    part: string;
    mode: string;
};

function validateConfig(config: any) : Config {
    return JSON.parse(config) as Config;
}

export function writeConfig(config: any) {
    fs.writeFileSync(getConfigFilePath(), JSON.stringify(config, null, 2));
}

function getConfigFilePath(): string {
    const homeDir = os.homedir();

    return path.join(homeDir, ".aoc_config.json");
}

export function readConfig(): Config {
    const configFilePath = getConfigFilePath();

    if (!fs.existsSync(configFilePath)) {
        throw new Error("Config file does not exist");
    }

    const configContent = fs.readFileSync(configFilePath, "utf-8");
    return validateConfig(configContent);
}