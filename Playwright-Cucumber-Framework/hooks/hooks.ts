import { Before, After, setDefaultTimeout} from '@cucumber/cucumber';

import { CustomWorld } from './custom-world';
import { config } from '../config/config';


// Set default timeout for each step
setDefaultTimeout(config.timeout);


// Before Scenario
Before(async function (this: CustomWorld) {

    console.log('Scenario started');

    await this.launchBrowser();

});


// After Scenario
After(async function (this: CustomWorld) {

    console.log('Scenario completed');

    await this.closeBrowser();

});