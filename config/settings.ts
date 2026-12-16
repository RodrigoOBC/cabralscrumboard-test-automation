import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname,'..', '.env') });

class Settings {
  public readonly baseUrl;
  public readonly demoBoardId: string | undefined;

  constructor() {
    this.baseUrl = process.env.BASE_URL;
    this.demoBoardId = process.env.CABRAL_E2E_BOARD_ID?.trim() || undefined;
  }
}

export const settings = new Settings();