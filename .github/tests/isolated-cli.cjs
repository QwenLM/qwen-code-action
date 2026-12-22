#!/usr/bin/env node
const assert = require('node:assert/strict');

if (process.argv.includes('--version')) {
  console.log('smoke');
  process.exit(0);
}

async function main() {
  const option = (name) => process.argv[process.argv.indexOf(name) + 1];
  assert.equal(option('--approval-mode'), 'default');
  assert.equal(process.env.OPENAI_API_KEY, 'isolated-placeholder');
  assert.ok(!process.env.GITHUB_TOKEN && !process.env.ISOLATED_GITHUB_TOKEN);
  const health = await fetch('http://model:8080/__health');
  assert.equal(await health.text(), 'ok');

  // Exercise both sidecars without calling a model or reading any GitHub data.
  const { github } = JSON.parse(option('--mcp-config')).mcpServers;
  const response = await fetch(github.httpUrl, {
    method: 'POST',
    headers: {
      ...github.headers,
      Accept: 'application/json, text/event-stream',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
  });
  assert.equal(response.status, 200);
  const tools = await response.text();
  const review = option('--prompt') === '/qwen-review';
  assert.equal(tools.includes('"name":"submit_pending_pull_request_review"'), review);
  assert.equal(tools.includes('"name":"add_issue_comment"'), !review);
  const content = [{ type: 'text', text: 'isolated smoke passed' }];
  console.log(JSON.stringify([{ type: 'assistant', message: { content } }]));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
