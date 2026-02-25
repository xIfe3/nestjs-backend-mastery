import {
    ConflictException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { Repository } from 'typeorm';
import { User } from '../user/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        private jwtService: JwtService,
    ) {}

    async login(data: LoginDto): Promise<{ accessToken: string }> {
        const { email, password } = data;

        const foundUser = await this.userRepo.findOne({
            where: { email },
            select: ['password'],
        });
        if (!foundUser) throw new UnauthorizedException('Account not found!');

        const isPasswordValid = await bcrypt.compare(
            password,
            foundUser.password,
        );

        if (!isPasswordValid)
            throw new UnauthorizedException('Invalid credentials!');

        const payload = {
            sub: foundUser.id,
            email: foundUser.email,
            role: foundUser.role,
        };

        const accessToken = this.jwtService.sign(payload);

        return {
            accessToken,
        };
    }

    async register(data: RegisterDto): Promise<{ accessToken: string }> {
        const existingUser = await this.userRepo.findOneBy({
            email: data.email,
        });

        if (existingUser) throw new ConflictException('Email already in use!');

        const hashedPassword = await bcrypt.hash(data.password, 10);

        const newUser = this.userRepo.create({
            ...data,
            password: hashedPassword,
        });

        await this.userRepo.save(newUser);

        const payload = {
            sub: newUser.id,
            email: newUser.email,
            role: newUser.role,
        };

        const accessToken = this.jwtService.sign(payload);

        return {
            accessToken,
        };
    }
}
