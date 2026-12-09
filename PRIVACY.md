# Privacy notice

PandoraBox (beta). Last updated: 9 December 2026.

In short: **your files go straight from one computer to the other, encrypted. We never see them, their names or their sizes. There are no accounts and no tracking.**

## What each part can see

| | The two computers | Our server (introduces the computers) | Relay (only if a direct connection is impossible) |
|---|---|---|---|
| File contents | Yes | **No** | **No** (encrypted) |
| File and folder names, sizes, how many | Yes | **No** | **No** |
| The words in the sharing code, the keys | Yes, in memory only | **No** | **No** |
| The number at the start of the code | Yes | Yes, until the two computers are connected | No |
| Device name you set in Settings | The other computer | **No** (sent encrypted) | No |
| IP addresses | Each other's (needed to connect) | Yes | Yes |
| Time of the transfer, amount of data | Yes | Time only | Time and amount relayed |

## Our server

The server only introduces the two computers. It holds the code's number in memory while the two computers find each other, then forgets it. IP addresses are kept in memory for a few minutes to stop abuse; they are written to a log only for abuse events, and then shortened (the last part removed). There is no database, no cookies and no analytics.

## Update checks

A few times a day the app asks GitHub (where this page lives) whether there is a newer version. GitHub sees your IP address, the time and that the request comes from the PandoraBox updater; the address asked for is the same for everyone and contains nothing about you. When you install an update, GitHub also sees the download. GitHub's own [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) applies to that. You can turn automatic checks off in **Settings**.

## On your computer

PandoraBox keeps its settings and, for transfers that can still be resumed, an encrypted record of the transfer (readable only by your Windows user). These records are deleted when a transfer finishes or 24 hours after it stopped. There is no history of past transfers.

## Usage data

The app sends **no** usage data. If optional anonymous statistics are added later, they will be off unless you turn them on, and this notice will say exactly what they contain before that release.

## Questions

Open an [issue](../../issues) (without private details), or for anything sensitive use the private channel in [SECURITY.md](SECURITY.md).
