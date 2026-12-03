import * as fs from "node:fs";
export class Global {
    data;
    constructor() {
        this.data = {
            "workSpaceRoot": "/home/ghibulo/programovani/typescript/ghidoc/workspace",
            "configName": "config.json"
        };
    }
    get_string_or_null(key) {
        if (key in this.data) {
            return this.data[key];
        }
        return null;
    }
    get_string(key) {
        if (key in this.data) {
            return this.data[key];
        }
        throw new Error(`Problem to get value for the key ${key}`);
    }
    get(key) {
        return this.get_string(key);
    }
}
//# sourceMappingURL=Global.js.map