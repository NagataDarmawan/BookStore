import { Module } from '@nestjs/common';
import { BookAuthorsController } from './book-authors.controller.js';
import { BookAuthorsService } from './book-authors.service.js';

@Module({
  controllers: [BookAuthorsController],
  providers: [BookAuthorsService]
})
export class BookAuthorsModule {}
