
const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const app = require('../index');
const Task = require('../model/task');

test('Unexpected errors return HTTP 500', async (t) => {

    t.mock.method(Task, 'find', async () => {
        throw new Error('Controlled database error');
    });

    const server = app.listen(0, '127.0.0.1');

    t.after(() => {
        return new Promise(resolve => server.close(resolve));
    });

    await once(server, 'listening');

    const port = server.address().port;

    const response = await fetch(
        `http://127.0.0.1:${port}/api/tasks`
    );

    const data = await response.json();

    console.log('HTTP Status:', response.status);
    console.log('Response:', data);

    assert.equal(response.status, 500);

    assert.deepEqual(data, {
        message: 'Internal Server Error'
    });
});
