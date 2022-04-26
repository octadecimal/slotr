/* eslint-disable no-case-declarations */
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
        const js = `
        global.slotr = function() { return Math.random() }
        `;
        eval(js);

        const lifecycle = (global as any).slotr;
        let iter = 1;
        let index = 0;
        for (let i = 1; i < 1_000_000; i++) {
          rand = lifecycle();

          if (i === iter) {
            index++;
            iter *= 2;
            threads.parentPort.postMessage({ type: 'progress', index: index, spins: i });
          }
        }

        console.log(lifecycle());

        // console.log('[worker] Done.');
        threads.parentPort.postMessage({ type: 'done', value: 0 });
        break;
    }
  });
}

console.log('Worker started!');
