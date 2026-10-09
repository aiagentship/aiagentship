# Credential guardrails

The conversation PAT is not stored in this project. Never transmit it without explicit approval identifying its destination and purpose. Existing GitHub CLI authentication is used for repository work.

## Local protection

Run `npm run guardrails:install` in each checkout to enable the pre-commit hook. Run `npm run check:secrets` before sharing or publishing changes. The hook scans staged blobs, so cleaning only the working copy cannot hide a staged credential. The full scan covers tracked and untracked non-ignored files. Ignored local credentials stay outside Git; forcibly staged environment and key files are blocked.

The offline scanner detects common GitHub/provider token formats, private-key headers, literal credential assignments and credentials in URLs. It prints locations and rule identifiers, never matched values. It does not send files to a scanning service.

## CI protection

The Credential guardrails workflow checks each pushed or proposed tree and runs scanner regression tests. Configure its `scan` job as a required branch check to enforce merge blocking. CI runs after upload, so the local hook is the first line of protection.

## Handling credentials

Keep approved credentials in a credential manager or server-side environment settings. Never use NEXT_PUBLIC variables for secrets. Commit only placeholder templates. Approval to use one credential for one service is not permission to forward it elsewhere.

If the scanner finds a credential, remove it from the index without displaying it. If it has already been exposed, arrange revocation and rotation with the account owner; deleting it from a file does not invalidate it.

## Limits

Git hooks can be bypassed and are not installed automatically in new clones. Pattern scanning cannot detect every secret, binary credential or historical commit. These controls cannot enforce network egress, stop other applications, or change chat retention and automatic memory capture. Never represent them as a universal guarantee.
