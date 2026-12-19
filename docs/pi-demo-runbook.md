# Optional Raspberry Pi demo runbook

The portfolio is static and must work when any Pi, tunnel, or external API is offline. No Pi endpoint is currently configured or verified.

## Before deployment

1. Choose a project and inspect its run instructions, dependencies, supported arm64 build, safe demo dataset, memory needs, and storage needs.
2. On the Pi, record OS release, architecture (`uname -m`), available RAM (`free -h`), and free storage (`df -h`). Do not install anything until the project build and data are understood.
3. Keep secrets outside Git. Use synthetic or controlled sample data; never publish student accounts, private journal entries, tokens, or personal records.

## Service design

- Run a least-privilege container or systemd service with restart policy and a health check. Bind to loopback or an isolated container network.
- Use ephemeral demo storage where practical. Restrict input size/rates and protect all administrative surfaces with authentication.
- Expose only the intended HTTP service through a managed HTTPS tunnel (for example, an owner-approved Cloudflare Tunnel hostname). Do not forward router ports or expose SSH, database, Docker socket, admin UI, or development servers.
- If browser code calls an API directly, restrict CORS to approved origins. Prefer same-origin UI and API paths.

## Verification and operations

Verify the service locally first, then verify the authorized HTTPS endpoint from a separate network without credentials in URLs. Record health check, logs, restart, shutdown, credential rotation, and rollback instructions for the chosen project. Do not add the public URL to project frontmatter until the owner approves its domain/account/security setup and the endpoint has been checked. Temporary tunnel URLs are not durable portfolio links.

## Current state

Blocked: no Pi hardware access, project choice, domain, or authorized tunnel configuration was provided. Portfolio pages do not poll for or depend on a Pi.
