# node-port-env

Minimal **Express** server that reads its port from the environment
(`process.env.PORT`), with a committed **`.env`** declaring `PORT=5000`.

## Expected on deploy
**Port inference → `port=5000` via the `.env` chain.** No `EXPOSE`, no
`docker-compose.yml`. The source has no literal port (`app.listen(process.env.PORT)`),
so the regex finds nothing; the `.env` entry `PORT=5000` is the deciding signal.
Should deploy and serve on 5000.

> `.env` is intentionally committed here — it is the inference signal. (No
> secrets; just `PORT`.)

## Run
```bash
npm install
PORT=5000 npm start
```
