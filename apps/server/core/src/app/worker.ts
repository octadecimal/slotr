/* eslint-disable @typescript-eslint/no-var-requires */
import * as threads from 'worker_threads';
// const threads = require('worker_threads');

if (threads.parentPort) {
  threads.parentPort.on('message', e => {
    // console.log('[worker message received]', e);
    let rand = 0;
    switch (e) {
      case 'start':
        // console.log('[worker] Starting...');
        for (let i = 0; i < 1_000_000_000; i++) {
          rand = Math.random();
        }
        // console.log('[worker] Done.');
        threads.parentPort.postMessage('done');
        break;
    }
  });
}

console.log('Worker started!');
