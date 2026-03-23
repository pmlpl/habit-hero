import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(dto: CreateUserDto): Promise<{
        data: {
            access_token: string;
            user: {
                id: number;
                email: string;
                username: string;
                level: number;
                exp: number;
                coins: number;
            };
        };
        message: string;
    }>;
    login(dto: LoginDto): Promise<{
        data: {
            access_token: string;
            user: {
                id: number;
                email: string;
                username: string;
                level: number;
                exp: number;
                coins: number;
            };
        };
        message: string;
    }>;
    getProfile(req: any): Promise<{
        data: any;
        message: string;
    }>;
    getFullProfile(req: any): Promise<{
        data: import("../entities/user.entity").User;
        message: string;
    }>;
    levelUp(req: any): Promise<{
        data: {
            id: number;
            email: string;
            username: string;
            level: number;
            exp: number;
            coins: number;
            streakDays: number;
            totalTasksCompleted: number;
            avatarUrl: string;
            hp: number;
            maxHp: number;
        };
        message: string;
    }>;
}
