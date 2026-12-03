
import * as fs from "node:fs";
import { Global } from "./Global.js";
import {StringNull } from "./Global.js";
import {StringList} from "./Global.js";
import {RecordStringList} from "./Global.js";
import {RecordString} from "./Global.js";
import {RecordAny} from "./Global.js";
import {Identifier} from "./Global.js";

export interface ContainerConfig {
    type: string;
    description: string;
    folders: string[];
    documents: string[];
}

export class Library {

    private static fs: typeof fs = fs;

    private static timeStamp(): string {
        const now = new Date();
        const yy = String(now.getFullYear()).slice(-2);
        const MM = String(now.getMonth() + 1).padStart(2, "0");
        const dd = String(now.getDate()).padStart(2, "0");
        const HH = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");
        return `${yy}${MM}${dd}${HH}${mm}${ss}`;
    }

    public static getFilesDirectories(path: string): RecordStringList {
        const entries = Library.fs.readdirSync(
            path,
            { withFileTypes: true }
        );
        var result:RecordStringList = {};

        result["files"] = entries
                            .filter(entry => entry.isFile())
                            .map(entry => entry.name)
        result["directories"] = entries
                            .filter(entry => entry.isDirectory)
                            .map(entry => entry.name)
        return result;
    }

    public static createJson(config: ContainerConfig, path: string): void {

        const jsonData = JSON.stringify(config, null, 2);
        console.log(jsonData)
        try {
            fs.writeFileSync(
                path,
                jsonData,
                'utf8'
            );
            console.log('Data written to file');
        } catch (err) {
            console.error('Error writing to file', err);
        }
    }

    public static readJson(path: string): RecordAny {
        return JSON.parse(fs.readFileSync(path, 'utf8')); 
    }

}
