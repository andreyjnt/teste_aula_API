import { BadRequestException, Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { randomUUID } from 'crypto';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('media')
export class MediaController {
  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, callback) => {
          callback(null, randomUUID() + extname(file.originalname).toLowerCase());
        },
      }),
      fileFilter: (req, file, callback) => {
        const tipoOk = /^image\/(jpeg|png)$/.test(file.mimetype);
        const extensaoOk = /\.(jpg|jpeg|png)$/i.test(file.originalname);

        if (!tipoOk || !extensaoOk) {
          return callback(new BadRequestException('Validation failed'), false);
        }
        callback(null, true);
      },
      limits: { fileSize: 2 * 1024 * 1024 },
    }),
  )
  enviar(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Validation failed');
    }
    return { url: `/uploads/${file.filename}` };
  }
}