# Registry submission runbook

Everything here is prepared. The remaining steps need your account login, so run them yourself (device-flow logins are the only interactive part).

Prepared in this repo:
- `server.json` - official MCP Registry metadata for `com.aiagentship/mcp`
- `skills/<slug>/SKILL.md` - four free skills, installable from this repo
- Live endpoints: `https://www.aiagentship.com/api/mcp` and `https://www.aiagentship.com/api/docs-mcp`

---

## 1. Official MCP Registry (registry.modelcontextprotocol.io)

The publisher CLI (`mcp-publisher`) is a Go binary from the registry's GitHub releases - the npm package of the same name is unrelated.

```bash
# Install from https://github.com/modelcontextprotocol/registry/releases (mcp-publisher)
# Then, for the com.aiagentship namespace, authenticate by DNS:
mcp-publisher login dns --domain aiagentship.com --private-key-file key.pem
# (or use the GitHub namespace instead: mcp-publisher login github  -> io.github.aiagentship/mcp)
mcp-publisher publish
```

DNS login needs an Ed25519 keypair and a TXT record on aiagentship.com that
`mcp-publisher login dns` tells you to create (the CLI prints the exact record).
DNS for aiagentship.com is on Spaceship, so add the TXT record there.

Before publishing, run `mcp-publisher init` in this directory if the schema in
`server.json` needs refreshing - it regenerates the file from the current schema.

## 2. Smithery (smithery.ai)

Smithery lists remote servers through its web UI:
1. Sign in at smithery.ai with GitHub.
2. Add server -> Remote HTTP -> URL `https://www.aiagentship.com/api/mcp`.
3. Paste the description from `server.json`.
4. Publish. It is reviewed before it appears in search.

## 3. skills.sh

skills.sh indexes SKILL.md files from public GitHub repos. This repo now has
`skills/<slug>/SKILL.md`:

```bash
# After pushing skills/ to main:
npx skills add aiagentship/aiagentship
```

That registers the skills under your account at skills.sh. See skills.sh/docs for
the current flags.

## 4. ChatGPT apps / connectors

1. Go to platform.openai.com -> Apps (or the ChatGPT apps submission form).
2. Submit a connector pointing at `https://www.aiagentship.com/api/mcp`.
3. Use the name/description from `server.json`; the icon is `https://www.aiagentship.com/logo.png`.

## 5. Claude connectors

- Claude.ai: Settings -> Connectors -> Add custom connector with `https://www.aiagentship.com/api/mcp`.
- Claude Code users can add it directly:
  ```bash
  claude mcp add --transport http aiagentship https://www.aiagentship.com/api/mcp
  ```

---

## After submission

Re-check each listing with the same tools agents use:
- `https://registry.modelcontextprotocol.io/v0/servers?search=aiagentship`
- smithery.ai search for "aiagentship"
- `npx skills add aiagentship/aiagentship` on a clean machine
