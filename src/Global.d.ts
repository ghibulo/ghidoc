export type StringNull = string | null;
export type StringList = string[];
export type RecordString = Record<string, string>;
export type RecordAny = Record<string, any>;
export type RecordStringList = Record<string, stringList>;
export type ContainerIdentifier = {
    timestamp: string;
} | {
    description: string;
};
export declare class Global {
    private data;
    constructor();
    get_string_or_null(key: string): stringNull;
    get_string(key: string): string;
    get(key: string): string;
}
//# sourceMappingURL=Global.d.ts.map