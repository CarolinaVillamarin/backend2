import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //establecer validaciones
  //de formato de request:
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //lanza mensaje de error en 
                       // en caso de atributos que no esten
      forbidNonWhitelisted: true, //quita atributos 
                                  //que no esta n en el dto
      transform: true, //transforma el tipo de dto
                       //en el request a los que estan en el dto
    })
  );

  app.enableCors();
  await app.listen(process.env.PORT ?? 8000);
}
bootstrap();
