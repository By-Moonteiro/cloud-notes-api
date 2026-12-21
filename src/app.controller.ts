import { Body, Controller, Get, Post } from '@nestjs/common';
import { timestamp } from 'rxjs';


interface Note{
  id: number;
  text: string;
  createdAt: string;
}

@Controller()
export class AppController {
  private notes: Note[] = [];

  @Get('health')
  health() {
    return {
      status: 'ok',
      uptime: process.uptime(),
      env: process.env.NODE_ENV ?? 'development',
      timestamp: new Date().toISOString(),
      version: '1.1'
    };
  }

  @Get('notes')
  findAll(): Note[] {
    return this.notes;
  }

  @Post('notes')
  create(@Body('text') text: string) {
    const note: Note = {
      id: this.notes.length + 1,
      text,
      createdAt: new Date().toISOString(),
    };
    this.notes.push(note);
    return note;
    }
  }
