// test-myprovider.js
const { getStreams } = require('./providers/myprovider.js');

async function test() {
  console.log('Testing...');
  const streams = await getStreams('808', 'movie'); // Shrek ID
  console.log('Streams found:', streams.length);
}

test();