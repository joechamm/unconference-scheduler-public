## Synopsis

UnConferenceScheduler is a node.js based application to assist in last minute scheduling between groups of investors and entrepreneurs. This is the public repository for work that was done in 2014.

The data in `data/` is demo data using fictional characters and companies from The Simpsons. It is not production participant data.

## Requirements

- Node.js 18 or newer
- npm

## Getting started

Install dependencies:

```sh
npm install
```

Build the browser application:

```sh
npm run build
```

Run the API and frontend in separate terminals:

```sh
npm run start:api
npm start
```

The frontend is served at `http://localhost:5000` and proxies API requests to `http://localhost:5001`.

Set `PORT` to change the frontend port or `API_PORT` to change the API port.

## Tests

```sh
npm test
```

## Contributors

Joe Cunningham

## License

The MIT License (MIT)

Copyright (c) 2014 Joe Cunningham

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
