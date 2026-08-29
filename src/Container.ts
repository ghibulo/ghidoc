import * as fs from "node:fs";

class Container {

    private parent_path: string;
    private folder_name: string;
    private time_stamp: string;
    private fs: typeof fs;
    private workspace_root: string = "/home/ghibulo/programovani/typescript/ghidoc/workspace"

    constructor () {

        this.fs = fs
        this.parent_path = ""
        this.folder_name = ""
        this.time_stamp = Container.timestamp()

    }
    public say() {
        console.log(this.time_stamp);
    }

    private static timestamp(): string {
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
    public writeJson(): void {

        const books =
        {
            title: "Alli goes to school",
            genre: "Fiction",
            type: "Children",
            pages: 56
        };

        const jsonData = JSON.stringify(books, null, 2);
        console.log(jsonData)

        fs.writeFile(`${this.workspace_root}/books1.json`, jsonData, 'utf8', (err) => {
            if (err) {
                console.error('Error writing to file', err);
            } else {
                console.log('Data written to file');
            }
        });
    }

    public readJson(): void {
        fs.readFile(`${this.workspace_root}/books1.json`, "utf8", function(err, data) { 

            if (err) throw err; 

            const books = JSON.parse(data); 
            console.log(books); 
        });

    }


}

var test: Container = new Container()
test.say()
test.readDir()
test.writeFile()
test.writeJson()
console.log("---read---")
test.readJson()