import * as fs from "node:fs";
import { Global } from "./Global.js";
import {StringNull } from "./Global.js";
import {StringList} from "./Global.js";
import {RecordStringList} from "./Global.js";
import {RecordString} from "./Global.js";
import {RecordAny} from "./Global.js";
import {ContainerConfig} from "./Library.js";
import {Library} from "./Library.js";
import {ContainerIdentifier} from "./Global.js";


export class Container {

    private parentPath: StringNull;
    private timeStamp: StringNull;
    private absolutePath: StringNull;
    private jsonContent: ContainerConfig | null;

    private static fs: typeof fs = fs;
    private static workspace_root: string;
    private static configName: string;

    constructor (environment: Global) {

        Container.fs = fs
        Container.workspace_root = environment.get('workSpaceRoot')
        Container.configName = environment.get('configName')

        this.parentPath = "";
        this.timeStamp = "";
        this.absolutePath = Container.workspace_root;
        this.jsonContent = Container.createContainerJson(this.absolutePath, "ghidocRoot");
    }

    private setPaths(parentPath: string, description: string) {
        this.parentPath = parentPath;
        this.description = description;
        this.timeStamp = Container.timeStamp();
        this.absolutePath = `${Container.workspace_root}/${parentPath}/${this.timeStamp}`;
    }

    public readJson(): ContainerConfig {
        return Library.readJson(`${this.absolutePath}/${Container.configName}`) as ContainerConfig
    }

    private addContainerItem(configPath: string, timeStamp: string ):void {
        var inputData : ContainerConfig = this.readJson<ContainerConfig>(configPath);
        inputData.containers.push(timeStamp);
        Container.createJson(inputData, configPath);
    }

    public createContainer(path: string, description: string): void{
        console.log(`${path}... ${description}`)
        this.setPaths(path, description)
        Container.fs.mkdirSync(`${this.absolutePath}`);
        this.addContainerItem(`${this.workspace_root}/${this.parentPath}/${Container.configName}`,this.timeStamp)
        this.createJson()
    }

    public frontContainer(containerName: ContainerIdentifier) {

        if (this.jsonContent == null) {
            this.jsonContent = this.readJson()
        } 
        if ("timestamp" in containerName) {
            containerName.timestamp
        }
        return this.findByDescription(containerName.description);
    }

    public static createContainerJson(path: string, description: string) {

        var data:ContainerConfig | null = null
        Container.fs.mkdirSync(path, { recursive: true });
        const filesDirectories: RecordStringList  = Library.getFilesDirectories(path)
        const rootFiles: StringList = filesDirectories["files"]
        if (!(Container.configName in rootFiles)) {

            const rootDirectories: StringList = filesDirectories["directories"]
            data =
            {
                type: "folder",
                description: description,
                folders: rootDirectories
                                .filter(entry => Container.isType(`${path}/${entry}`, "folder")),
                documents: rootDirectories
                                .filter(entry => Container.isType(`${path}/${entry}`, "document"))
            };
            Library.createJson(data, `${path}/${Container.configName}`);
        } else {
            data = Library.readJson(path) as ContainerConfig
        }
        return data as ContainerConfig
    }

    public static isType(path: string, type: string) {
        const rootFiles: StringList = Library.getFilesDirectories(path)["files"]

        if (!(Container.configName in rootFiles)) {
            return false;
        }
        const content: RecordAny = Library.readJson(`${path}/${Container.configName}`)
        if (("type" in content)&&(content["type"]===type)) {
            return true;
        }
        return false;
    }


}

//var test: Container = new Container()
//test.writeFile()
//console.log("---read---")
//test.readJson()
//test.createContainer("","angličtina a němčina")