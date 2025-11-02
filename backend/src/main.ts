import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as cookieParser from 'cookie-parser';
import * as session from 'express-session';
import * as passport from 'passport';

const originList = ['http://localhost:3000', 'http://127.0.0.1:3000'];

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: {
      origin: originList,
      credentials: true,
    },
  });
  // const app = await NestFactory.create(AppModule);
  // app.use(cookieParser(process.env.COOKIE_SECRET));
  app.use(cookieParser());
  app.enableCors({
    origin: originList, // Front-end URL
    credentials: true, // Allow cookies
  });
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.use(
    session({
      // name: 'token',
      secret: process.env.SESSION_SECRET,
      saveUninitialized: false,
      resave: false,
      cookie: {
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly: true,
      },
    }),
  );
  app.use(passport.initialize());
  app.use(passport.session());
  await app.listen(process.env.PORT || 5000, () =>
    console.log('Server is running'),
  );
}
bootstrap();
