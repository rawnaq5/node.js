const http = require('http');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api',
  method: 'GET'
};

const req = http.request(options, (res) => {
  let data = '';

  if (res.statusCode !== 200) {
    console.error(`Request failed with status code: ${res.statusCode}`);
    return;
  }

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const parsedData = JSON.parse(data);
      console.log('Response from API:');
      console.log(parsedData);
    } catch (error) {
      console.error('Error parsing JSON response:', error.message);
    }
  });
});

req.on('error', (error) => {
  console.error('Error sending request:', error.message);
});

req.end();