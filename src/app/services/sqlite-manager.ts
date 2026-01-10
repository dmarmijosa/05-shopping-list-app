import { inject, Injectable, signal } from '@angular/core';
import { Platform } from '@ionic/angular';
import { CapacitorSQLite } from '@capacitor-community/sqlite';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root',
})
export class SqliteManager {
  private readonly platform = inject(Platform);
  private readonly isWeb = signal(false);
  private readonly isIos = signal(false);
  private readonly isReady = signal(false);

  async init() {
    try {
      this.isWeb.set(this.platform.is('desktop'));
      this.isIos.set(this.platform.is('ios'));

      if (this.isWeb()) await CapacitorSQLite.initWebStore();

      const database = await CapacitorSQLite.isDatabase({
        database: environment.dbName,
      });

      if (!database.result) await this.downloadDatabase();

      await this.connectDatabase();
    } catch (error) {
      console.error('Error initializing database:', error);
      throw error;
    }
  }

  async downloadDatabase() {
    try {
      const response = await fetch('assets/db/db.json');
      const jsonstring = await response.text();
      const validation = await CapacitorSQLite.isJsonValid({
        jsonstring,
      });

      if (validation.result) {
        await CapacitorSQLite.importFromJson({ jsonstring });
      } else {
        throw new Error('Invalid JSON database format');
      }
    } catch (error) {
      console.error('Error downloading database:', error);
      throw error;
    }
  }

  async connectDatabase() {
    try {
      await CapacitorSQLite.createConnection({ database: environment.dbName });
      await CapacitorSQLite.open({ database: environment.dbName });
      this.isReady.set(true);
    } catch (error) {
      console.error('Error connecting to database:', error);
      throw error;
    }
  }
}
