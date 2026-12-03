import { Container } from "./Container.js";
import { Global } from "./Global.js";
export class Manager {
    c;
    global;
    constructor() {
        console.log("manager starts");
        this.global = new Global();
        const workspace = this.global.get('workSpaceRoot');
        console.log(`global... ${workspace}`);
        this.c = new Container(this.global);
        this.c.createContainer("", "filozofie");
    }
}
var test = new Manager();
//# sourceMappingURL=Manager.js.map