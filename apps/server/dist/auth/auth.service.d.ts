import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private userRepo;
    private jwtService;
    constructor(userRepo: Repository<User>, jwtService: JwtService);
    register(dto: CreateUserDto): Promise<{
        access_token: string;
        user: {
            id: number;
            email: string;
            username: string;
            level: number;
            exp: number;
            coins: number;
        };
    }>;
    login(dto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: number;
            email: string;
            username: string;
            level: number;
            exp: number;
            coins: number;
        };
    }>;
    private generateToken;
    getUserProfile(userId: number): Promise<User>;
    levelUp(userId: number): Promise<{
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
    }>;
}
