import * as fs from "node:fs";
const configName: string = "config.json"

class Container {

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

    public readDir(): void {

        this.fs.readdir(this.workspace_root, function (err, files) {
        if (err) {
            throw err;
        }
        console.log(files);
        });

        console.log("reading files...");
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
    public createJson(): void {

        const data =
        {
            type: "container",
            description: this.description
        };

        const jsonData = JSON.stringify(data, null, 2);
        console.log(jsonData)
        try {
            fs.writeFileSync(
                `${this.absolutePath}/${configName}`,
                jsonData,
                'utf8'
            );
            console.log('Data written to file');
        } catch (err) {
            console.error('Error writing to file', err);
        }
    }

    public readJson(): void {
        fs.readFile(`${this.workspace_root}/books1.json`, "utf8", function(err, data) { 

            if (err) throw err; 

            const books = JSON.parse(data); 
            console.log(books); 
        });

    }

    public createContainer(path: string, description: string): void{
        console.log(`${path}... ${description}`)
        this.setPaths(path, description)
        this.fs.mkdirSync(`${this.absolutePath}`);
        this.createJson()
    }


}

var test: Container = new Container()
//test.readDir()
//test.writeFile()
//console.log("---read---")
//test.readJson()
test.createContainer("","angličtina a němčina")