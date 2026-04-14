import { UserService } from "./user.service";
export declare class UserController {
    private userService;
    constructor(userService: UserService);
    listUsers(): Promise<{
        id: string;
        createdAt: Date;
        username: string;
    }[]>;
}
