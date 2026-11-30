import { searchShows } from './services/index.ts';
import { client } from './cache/index.ts';

const params = { show: 'six', countryCode: 'US' };

console.time('first search');
const first = await searchShows(params);
console.timeEnd('first search');

console.time('second search');
const second = await searchShows(params);
console.timeEnd('second search');

console.log('result counts:', first.length, second.length);

await client.quit(); // close the connection so the script can exit
