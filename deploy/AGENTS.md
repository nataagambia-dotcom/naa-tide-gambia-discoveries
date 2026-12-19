# Own-server deployment
- Own-server deployment lives here (guide, nginx, services, backup); the Node build is `NITRO_PRESET=node-server`, and the public origin behind a proxy comes only from `CMS_PUBLIC_ORIGIN`, never forwarded headers. Why: owner hosts independently; headers can be forged.
