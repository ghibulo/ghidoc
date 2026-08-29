class Container {
    parent_path;
    folder_name;
    time_stamp;
    constructor() {
        this.parent_path = "";
        this.folder_name = "";
        this.time_stamp = new Date().toLocaleString();
    }
    say() {
        console.log(this.time_stamp);
    }
}
var test = new Container();
test.say();
export {};
//# sourceMappingURL=Container.js.map