import { CloudinaryService } from 'src/cloudinary/cloudinary.service';
import { InjectRedis } from '@nestjs-modules/ioredis';
import { LoginDto, RegisterDto } from './dto';
import { fakeUsers } from 'src/utils/users';
import { Request, Response } from 'express';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import Redis from 'ioredis';
import {
  BadRequestException,
  HttpException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

type UserDetails = {
  email: string;
  name: string;
  image: string;
};

@Injectable()
export class AuthService {
  constructor(
    @InjectRedis() private readonly redis: Redis,
    private readonly jwtService: JwtService,
    private readonly cloudinary: CloudinaryService,
  ) {}

  async register(registerDto: RegisterDto, image: Express.Multer.File) {
    const { email, name, password } = registerDto;

    const user = await this.redis.get(`user:${email}`);

    if (user) {
      throw new BadRequestException('User already exist');
    }

    const { secure_url: userImg } = await this.uploadImage(image);
    const hashPassword = await bcrypt.hash(password, 10);
    const userId = crypto.randomUUID();

    try {
      await this.redis.set(`user:${email}`, userId);
      await this.redis.hset(`user:${userId}`, {
        id: userId,
        name,
        email,
        image: userImg,
        password: hashPassword,
      });
    } catch (error) {
      throw new HttpException('Something went wrong', 500);
    }

    const hashUser = await this.redis.hgetall(`user:${userId}`);
    delete hashUser.password;

    const token = await this.jwtService.sign(hashUser);

    delete hashUser.password;

    return { user: hashUser, token };
  }

  async login({ email, password }: LoginDto) {
    const userId = await this.redis.get(`user:${email}`);

    if (!userId) {
      throw new NotFoundException('Invalid credentials');
    }

    const hashUser = await this.redis.hgetall(`user:${userId}`);
    const isPasswordCorrect = await bcrypt.compare(password, hashUser.password);

    if (!isPasswordCorrect) {
      throw new UnauthorizedException('Invalid credentials');
    }
    delete hashUser.password;

    // const token = this.jwtService.sign({
    //   userId: hashUser.id,
    //   name: hashUser.name,
    //   email: hashUser.email,
    // });
    delete hashUser.password;

    return hashUser;
  }

  validateUser({ email, password }: LoginDto) {
    const findUser = fakeUsers.find((user) => user.email === email);

    if (!findUser) return null;

    const { password: pw, ...user } = findUser;
    if (password === findUser.password) {
      // return this.jwtService.sign(user);
    }
    // if (password !== findUser.password) {
    //   throw new UnauthorizedException('Invalid credentials');
    // }
    // const { password: pw, ...user } = findUser;

    // const token = this.jwtService.sign(user);

    // return token;
  }

  async validateGoogleUser(userDetails: UserDetails) {
    const { email, name, image } = userDetails;

    const userId = await this.redis.get(`user:${email}`);

    if (userId) {
      console.log(`user found with id ${userId}`);
      const hashUser = await this.redis.hgetall(`user:${userId}`);
      delete hashUser.password;

      return hashUser;
    }

    if (!userId) {
      console.log('user not found...creating user');
      const newUserId = crypto.randomUUID();

      try {
        await this.redis.set(`user:${email}`, newUserId);
        const newUser = await this.redis.hset(`user:${newUserId}`, {
          id: newUserId,
          name,
          email,
          image,
        });
        return newUser;
      } catch (error) {
        throw new HttpException('Something went wrong', 500);
      }
    }
  }

  async validateUserByToken(token: string): Promise<any> {
    try {
      const user = this.jwtService.verify(token); // Verify the JWT token
      // Fetch user data from DB or cache using the payload info
      // const user = {
      //   id: payload.userId,
      //   name: payload.name,
      //   email: payload.email,
      // }; // Example user object
      return user;
    } catch (err) {
      console.log(err);
      return null; // Return null if token is invalid
    }
  }

  generateJwtToken(user: Express.User, res: Response) {
    // return this.jwtService.sign(user);
    const token = this.jwtService.sign(user);
    const oneDay = 1000 * 60 * 60 * 24;
    res.cookie('token', token, {
      httpOnly: true,
      expires: new Date(Date.now() + oneDay),
      // secure: process.env.NODE_ENV === 'production',
      // secure: false,
      // signed: true,
    });
  }

  async uploadImage(image: Express.Multer.File) {
    const uploadedImage = await this.cloudinary.uploadImage(image);
    return uploadedImage;
  }

  async logout(req: Request, res: Response) {
    try {
      res.cookie('token', 'logout', {
        httpOnly: true,
        expires: new Date(Date.now()),
      });

      res.cookie('connect.sid', 'logout', {
        httpOnly: true,
        expires: new Date(Date.now()),
      });

      // req.logout((err) => {
      //   if (err) {
      //     console.log(err);
      //     throw new HttpException('Something went wrong', 500);
      //   }
      // });

      return { msg: 'user logged out!' };
    } catch (error) {
      console.log(error);
    }
  }

  async findUserById(id: string) {
    const user = await this.redis.hgetall(`user:${id}`);
    delete user.password;
    return user;
  }
}
