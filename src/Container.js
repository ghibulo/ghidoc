import * as fs from "node:fs";
import { Global } from "./Global.js";
import { StringNull } from "./Global.js";
import { StringList } from "./Global.js";
import { RecordStringList } from "./Global.js";
import { RecordString } from "./Global.js";
import { RecordAny } from "./Global.js";
import { ContainerConfig } from "./Library.js";
import { Library } from "./Library.js";
import { ContainerIdentifier } from "./Global.js";
export class Container {
    parentPath;
    timeStamp;
    absolutePath;
    jsonContent;
    static fs = fs;
    static workspace_root;
    static configName;
    constructor(environment) {
        Container.fs = fs;
        Container.workspace_root = environment.get('workSpaceRoot');
        Container.configName = environment.get('configName');
        this.parentPath = "";
        this.timeStamp = "";
        this.absolutePath = Container.workspace_root;
        this.jsonContent = Container.createContainerJson(this.absolutePath, "ghidocRoot");
    }
    setPaths(parentPath, description) {
        this.parentPath = parentPath;
        this.description = description;
        this.timeStamp = Container.timeStamp();
        this.absolutePath = `${Container.workspace_root}/${parentPath}/${this.timeStamp}`;
    }
    readJson() {
        return Library.readJson(`${this.absolutePath}/${Container.configName}`);
    }
    addContainerItem(configPath, timeStamp) {
        var inputData = this.readJson(configPath);
        inputData.containers.push(timeStamp);
        Container.createJson(inputData, configPath);
    }
    createContainer(path, description) {
        console.log(`${path}... ${description}`);
        this.setPaths(path, description);
        Container.fs.mkdirSync(`${this.absolutePath}`);
        this.addContainerItem(`${this.workspace_root}/${this.parentPath}/${Container.configName}`, this.timeStamp);
        this.createJson();
    }
    frontContainer(containerName) {
        if (this.jsonContent == null) {
            this.jsonContent = this.readJson();
        }
        if ("timestamp" in containerName) {
            containerName.timestamp;
        }
        return this.findByDescription(containerName.description);
    }
    static createContainerJson(path, description) {
        var data = null;
        Container.fs.mkdirSync(path, { recursive: true });
        const filesDirectories = Library.getFilesDirectories(path);
        const rootFiles = filesDirectories["files"];
        if (!(Container.configName in rootFiles)) {
            const rootDirectories = filesDirectories["directories"];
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
        }
        else {
            data = Library.readJson(path);
        }
        return data;
    }
    static isType(path, type) {
        const rootFiles = Library.getFilesDirectories(path)["files"];
        if (!(Container.configName in rootFiles)) {
            return false;
        }
        const content = Library.readJson(`${path}/${Container.configName}`);
        if (("type" in content) && (content["type"] === type)) {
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
//# sourceMappingURL=Container.js.map