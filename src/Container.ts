import * as fs from "node:fs";
export const configName: string = "config.json"

export interface ContainerConfig {
    type: string;
    description: string;
    containers: string[];
    documents: string[];
}


export class Container {

    private parentPath: string;
    private folderName: string;
    private absolutePath: string;
    private fs: typeof fs;
    private workspace_root: string = "/home/ghibulo/programovani/typescript/ghidoc/workspace"
    private description: string;

    constructor () {

        this.fs = fs
        this.parentPath = ""
        this.folderName = ""
        const rootFiles: string[] = this.getGiles(this.workspace_root)
        if (!(configName in rootFiles)) {

            const data:ContainerConfig =
            {
                type: "container",
                description: "ghidocRoot",
                containers: [],
                documents: []
            };

            this.createJson(data, `${this.workspace_root}/${configName}`);
        }
        this.description = ""
        this.absolutePath = ""
    }
    private setPaths(parentPath: string, description: string) {
        this.parentPath = parentPath;
        this.description = description;
        this.folderName = Container.timeStamp();
        this.absolutePath = `${this.workspace_root}/${parentPath}/${this.folderName}`;
    }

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

    public getGiles(path: string): string[] {
        const entries = this.fs.readdirSync(
            path,
            { withFileTypes: true }
        );

        return entries
            .filter(entry => entry.isFile())
            .map(entry => entry.name);
    }

    public writeFile(): void {


        let md = `
            This is a New File
            ==================

            ES6 Template Strings are cool. They honor whitespace.

            * Template Strings
            * Node File System
            * Readline CLIs
        `;

        fs.writeFile(`${this.workspace_root}/javascript.md`, md.trim(), function (err) {
            if (err) {
                throw err;
            }
            fs.appendFileSync(
                "javascript.md",
                "\n\n### Node.js Everyone!"
            );
            console.log("Markdown Created");
        });

    }
    public createJson(config?: ContainerConfig, path?: string): void {
        let data:ContainerConfig

        if (config === undefined) {
            data =
            {
                type: "container",
                description: this.description,
                containers: [],
                documents: []
            };
        } else {
            data = config
        }

        const jsonData = JSON.stringify(data, null, 2);
        console.log(jsonData)
        try {

            if (path === undefined) {
                fs.writeFileSync(
                    `${this.absolutePath}/${configName}`,
                    jsonData,
                    'utf8'
                );
            } else {
                fs.writeFileSync(
                    path,
                    jsonData,
                    'utf8'
                );
            }
            console.log('Data written to file');
        } catch (err) {
            console.error('Error writing to file', err);
        }
    }

    public readJson<T>(pathParameter?: string): T {
        if (pathParameter === undefined) {
            return JSON.parse(fs.readFileSync(`${this.absolutePath}/${configName}`, 'utf8')); 
        } 
        return JSON.parse(fs.readFileSync(pathParameter, 'utf8')); 
    }

    private addContainerItem(configPath: string, folderName: string ):void {
        var inputData : ContainerConfig = this.readJson<ContainerConfig>(configPath);
        inputData.containers.push(folderName);
        this.createJson(inputData, configPath);
    }

    public createContainer(path: string, description: string): void{
        console.log(`${path}... ${description}`)
        this.setPaths(path, description)
        this.fs.mkdirSync(`${this.absolutePath}`);
        this.addContainerItem(`${this.workspace_root}/${this.parentPath}/${configName}`,this.folderName)
        this.createJson()
    }


}

//var test: Container = new Container()
//test.writeFile()
//console.log("---read---")
//test.readJson()
//test.createContainer("","angličtina a němčina")