import { inject, Service } from '@angular/core';
import { APP_LOCAL_STORAGE } from '@app/app.tokens';

@Service()
export class LocalStorageService {
  private _appLocalStorageKey = inject<string>(APP_LOCAL_STORAGE);

  public set(key: string, value: unknown): void {
    const fullKey = `${this._appLocalStorageKey}:${key}`;
    localStorage.setItem(fullKey, this._valueToStore(value));
  }

  public get<T>(key: string): T | null {
    const fullKey = `${this._appLocalStorageKey}:${key}`;
    const item = localStorage.getItem(fullKey);
    return item ? JSON.parse(item) : null;
  }

  public remove(key: string): void {
    const fullKey = `${this._appLocalStorageKey}:${key}`;
    localStorage.removeItem(fullKey);
  }

  private _valueToStore(value: unknown): string {
    return typeof value === 'string' ? value : JSON.stringify(value);
  }
}
