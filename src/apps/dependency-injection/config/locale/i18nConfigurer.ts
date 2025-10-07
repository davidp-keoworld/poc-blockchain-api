import { I18nConfig } from '@keo/localization';
import path from 'path';


export class I18nConfigurer implements I18nConfig {
  locales: string[];
  defaultLocale: string;
  queryParameter: string;
  directory: string;

  constructor() {
    this.locales = ['en'];
    this.defaultLocale = 'en';
    this.queryParameter = 'lang';
    this.directory = path.join('./', 'locales');
  }
}
