import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';

import { AppModule } from './app/app.module';

addIcons(allIcons);

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.log(err));