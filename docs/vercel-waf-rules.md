# Vercel WAF rules for the MCP surface

The app rate limits in `app/api/mcp/route.ts` and `app/api/audit/route.ts` are per-instance and best effort. These dashboard rules (Vercel → Project → Firewall) enforce limits globally, before the function runs.

## 1. Rate limit the MCP endpoint

- Rule name: `mcp-rate-limit`
- Match: Path equals `/api/mcp`
- Action: Rate Limit
- Keys: IP
- Limit: 120 requests per 15 minutes
- Response: 429

## 2. Rate limit the audit API

- Rule name: `audit-submit-rate-limit`
- Match: Path equals `/api/audit`
- Action: Rate Limit
- Keys: IP
- Limit: 20 requests per 15 minutes (the app enforces 6 for submissions)
- Response: 429

## 3. Block non-POST writes to JSON-RPC endpoints

- Rule name: `mcp-methods`
- Match: Path starts with `/api/mcp` AND Method is not `POST` and is not `GET`
- Action: Deny
- Response: 405

## 4. Challenge obvious bot floods on the PDF endpoint

- Rule name: `pdf-rate-limit`
- Match: Path equals `/api/diagnostics-pdf`
- Action: Rate Limit
- Keys: IP
- Limit: 30 requests per 15 minutes

## Verify after enabling

```bash
# Normal call still works
curl -s -X POST https://www.aiagentship.com/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}' | head -c 200

# Flood check: the 121st call in 15 minutes should return 429
for i in $(seq 1 125); do
  curl -s -o /dev/null -w "%{http_code}\n" -X POST https://www.aiagentship.com/api/mcp \
    -H "Content-Type: application/json" \
    -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
done | sort | uniq -c
```
