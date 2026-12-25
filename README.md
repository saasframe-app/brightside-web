# Brightside Web

Customer portal for Brightside Solar. Homeowners get a quote, follow their install and watch their panels produce.

## Features

- Instant quotes from a monthly electricity bill
- Install timeline with permits, inspection and grid connection
- Production monitoring, day by day

## Install timeline statuses

A project moves through these statuses in order. The timeline shows the
current status, so the customer can see what has happened and what is next.

| Status | What the customer sees |
| --- | --- |
| Site survey | The home is checked to confirm the system fits before the project goes ahead. |
| Permit submitted | The permit application has been sent and is waiting for a decision. |
| Permit approved | The permit has been granted, so the install can be scheduled. |
| Install scheduled | An install date has been booked. |
| Installed | The panels are fitted and the system is waiting for inspection. |
| Inspection | The installed system is being inspected. |
| Permission to operate | The system is approved to be switched on and start producing. |

## Getting started

```sh
npm install
npm test
npm start
```

## Project layout

| Folder | What it holds |
| --- | --- |
| `src/` | Quote engine and server |
| `tests/` | Node test runner suites |
| `.github/workflows/` | CI on Node 20 and 22 |

## License

MIT
