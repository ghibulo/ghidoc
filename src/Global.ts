import * as fs from "node:fs";

export class Global {

    private data: Record<string,string>;
    constructor() {
        this.data = {
            "workSpaceRoot": "/home/ghibulo/programovani/typescript/ghidoc/workspace"
        }
    }
    get(key:string): string|null {
        if (key in this.data) {
            return this.data[key]
        }
        return null
    }

}