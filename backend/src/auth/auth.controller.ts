import { FileInterceptor } from '@nestjs/platform-express';
import { CookieAuthGuard } from './guards/cookie.guard';
import { imageFileValidators } from 'src/utils/helpers';
import { AuthentecatingGuard, JwtAuthGuard, LocalGuard } from './guards';
import { AuthService } from './auth.service';
import { Request, Response } from 'express';
import { RegisterDto } from './dto';
import {
  Body,
  Controller,
  HttpStatus,
  Post,
  UseGuards,
  HttpCode,
  Get,
  Req,
  Res,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
} from '@nestjs/common';
import { GoogleAuthGuard } from './guards/google-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('login')
  @HttpCode(HttpStatus.OK)
  @UseGuards(LocalGuard)
  login(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const user = req.user;
    this.authService.generateJwtToken(user, res);

    return { user };
  }

  // @Get('status/by-token')
  // @HttpCode(HttpStatus.OK)
  // @UseGuards(JwtAuthGuard)
  // getUserStatusByToken(@Req() req: Request) {
  //   return { user: req.user };
  // }

  @Get('status')
  @HttpCode(HttpStatus.OK)
  @UseGuards(CookieAuthGuard)
  // @UseGuards(AuthentecatingGuard)
  getUserStatusByCookie(@Req() req: Request) {
    return { user: req.user };
  }

  @Post('register')
  @UseInterceptors(FileInterceptor('image'))
  async register(
    @Res({ passthrough: true }) res: Response,
    @Body() registerDto: RegisterDto,
    @UploadedFile(new ParseFilePipe(imageFileValidators))
    image: Express.Multer.File,
  ) {
    console.log({ image, registerDto });

    const { user, token } = await this.authService.register(registerDto, image);
    res.cookie('token', token, { httpOnly: true });

    return { user };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @UseGuards(CookieAuthGuard)
  // @UseGuards(AuthentecatingGuard)
  logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    return this.authService.logout(req, res);
  }

  @Get('google/login')
  @UseGuards(GoogleAuthGuard)
  googleLogin() {
    return { msg: 'Google Auth' };
  }

  @Get('google/redirect')
  @UseGuards(GoogleAuthGuard)
  googleRedirect(@Req() req: Request, @Res() res: Response) {
    this.authService.generateJwtToken(req.user, res);

    console.log('google redirect: ', req.headers['set-cookie']);
    // return { user: req.user };

    res.redirect('http://localhost:3000/login');

    return res.clearCookie('connect.sid');
  }
}
