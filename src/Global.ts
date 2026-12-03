import * as fs from "node:fs";

export type StringNull = string | null
export type StringList = string[]
export type RecordString = Record<string,string>
export type RecordAny = Record<string,any>
export type RecordStringList = Record<string,stringList>
export type ContainerIdentifier =
                | { timestamp: string }
                | { description: string };
        
export class Global {

    private data: recordString;
    constructor() {
        this.data = {
            "workSpaceRoot": "/home/ghibulo/programovani/typescript/ghidoc/workspace",
            "configName": "config.json"
        }
    }
    get_string_or_null(key:string): stringNull {
        if (key in this.data) {
            return this.data[key]
        }
        return null
    }

    get_string(key:string): string {
        if (key in this.data) {
            return this.data[key]
        }
        throw new Error(`Problem to get value for the key ${key}`)
    }

    get(key: string): string {
        return this.get_string(key);
    }


}