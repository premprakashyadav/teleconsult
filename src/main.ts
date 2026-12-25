import 'reflect-metadata';
import { Module } from '@nestjs/common';
import { APP_GUARD, NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AccountController } from './account';
import { MoreController } from './more';
import { AuthController, AuthGuard } from './auth';
import { cfg } from './config';
import { ConsultController } from './consult';
import { DevController, WebhookController } from './payments';

@Module({
  controllers: [MoreController, AccountController, AuthController, ConsultController, WebhookController, ...(cfg.dev ? [DevController] : [])],
  providers: [{ provide: APP_GUARD, useClass: AuthGuard }],
})
class AppModule {}

NestFactory.create<NestExpressApplication>(AppModule, { rawBody: true }).then(app => {
  app.enableCors({ origin: ['capacitor://localhost', 'https://localhost'] });
  app.useStaticAssets(join(__dirname, '..', 'public'));
  return app.listen(3000);
});
