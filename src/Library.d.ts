import { RecordStringList } from "./Global.js";
import { RecordAny } from "./Global.js";
export interface ContainerConfig {
    type: string;
    description: string;
    folders: string[];
    documents: string[];
}
export declare class Library {
    private static fs;
    private static timeStamp;
    static getFilesDirectories(path: string): RecordStringList;
    static createJson(config: ContainerConfig, path: string): void;
    static readJson(path: string): RecordAny;
}
//# sourceMappingURL=Library.d.ts.map