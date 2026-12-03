import { Global } from "./Global.js";
import { ContainerConfig } from "./Library.js";
import { ContainerIdentifier } from "./Global.js";
export declare class Container {
    private parentPath;
    private timeStamp;
    private absolutePath;
    private jsonContent;
    private static fs;
    private static workspace_root;
    private static configName;
    constructor(environment: Global);
    private setPaths;
    readJson(): ContainerConfig;
    private addContainerItem;
    createContainer(path: string, description: string): void;
    frontContainer(containerName: ContainerIdentifier): any;
    static createContainerJson(path: string, description: string): ContainerConfig;
    static isType(path: string, type: string): boolean;
}
//# sourceMappingURL=Container.d.ts.map