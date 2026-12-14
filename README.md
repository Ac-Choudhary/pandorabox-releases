# PandoraBox

**Send files and folders straight from one computer to another, end-to-end encrypted.** No account, no upload to a cloud.

PandoraBox is in **beta** for Windows 10 and 11. Linux and macOS come later.

**[⬇ Download the latest version](../../releases/latest)**

---

## How it works

1. **Send:** choose files or folders (or drop them on the window) and click **Create key**. You get a short key such as `4821-apple-river-stone`, and a QR code.
2. **Give the other person the key** in any way you like: say it, text it, show the QR code.
3. **Receive:** they type the key into PandoraBox on their computer.
4. **Check and allow:** both screens show the same short verification number. If they match, the sender clicks **Numbers match, allow** and the receiver sees the list of files and clicks **Accept and save**.
5. The files go **directly between the two computers**. If a direct connection is impossible (some company or mobile networks), an encrypted relay passes the data along without being able to read it. A transfer through the relay is limited to about 10 GB; direct transfers have no limit.

## Features

- **Files and whole folders**, any number, and any size when the connection is direct. Folder structure is kept.
- **End-to-end encryption** with keys that only the two devices have. Nothing readable passes through any server.
- **Every piece is checked.** Each chunk and then each whole file is verified before it is saved, so a file that arrives is exactly the file that was sent.
- **Resumes after interruptions.** A dropped connection, a sleeping laptop or a closed app: the transfer continues where it stopped, for up to 24 hours.
- **You stay in control:** the sender approves the receiving device, the receiver accepts the files, either side can pause or cancel.
- **Safe by default:** received files are never opened automatically and are marked as downloaded from the internet (Windows SmartScreen checks them as usual). Hidden files inside folders (like `.env` or `.ssh`) are skipped unless you turn them on.
- **Upload speed limit**, optional compression, notifications when a transfer needs you, light and dark themes, full keyboard use.
- **Updates itself:** PandoraBox tells you when a new version is out and installs it when you click **Update now**. Updates are checked against PandoraBox's signature before anything is installed.

## Why it is private

- **The key's words never leave your computer.** Both apps use them to agree on a secret that encrypts everything. Our server only sees the number at the start of the key, which is useless without the words.
- **One guess only.** A wrong key ends the attempt for good, so nobody can try keys until one works. Each key works once.
- **The server only introduces the two computers.** It never sees file names, sizes, contents, the key's words or the encryption secret, and it keeps nothing after the introduction.
- **No accounts, no tracking, no ads.** The app sends no usage data. See the [privacy notice](PRIVACY.md).

## System requirements

- Windows 10 or Windows 11, 64-bit.
- Microsoft Edge WebView2 (built into Windows 11; the installer adds it on Windows 10 if missing).
- An internet connection on both computers, at the same time.

## Install

1. Open the [latest release](../../releases/latest) and download **`PandoraBox_<version>_x64-setup.exe`**.
2. Run it. It installs for your Windows user only and needs no administrator rights.
3. **"Windows protected your PC"?** The beta installer is not code-signed yet (a code-signing certificate costs money every year; it will come before the full release). Click **More info**, check the file name, then **Run anyway**. If you want to be sure the file is the real one first, check it as below.

### Check the download (optional)

**Checksum.** In PowerShell, in the folder you downloaded to:

```powershell
Get-FileHash .\PandoraBox_<version>_x64-setup.exe -Algorithm SHA256
```

The result must equal the line for that file in `SHA256SUMS.txt` on the same release page.

**Signature.** Each installer is signed with PandoraBox's update key, the same key the app uses to check its own updates. With [minisign](https://jedisct1.github.io/minisign/):

```powershell
# The .sig file on the release page is base64 text; turn it into a .minisig file first.
$sig = Get-Content .\PandoraBox_<version>_x64-setup.exe.sig -Raw
[IO.File]::WriteAllBytes("$PWD\setup.minisig", [Convert]::FromBase64String($sig.Trim()))
minisign -Vm .\PandoraBox_<version>_x64-setup.exe -x .\setup.minisig -P RWQkpDPwMah3pVeZiTX6XmH6wp6SQLCpmPu1w6hkbPiRuEhSJZ+2ohW4
```

It must say `Signature and comment signature verified`, and the trusted comment must name the version you downloaded. PandoraBox's public key (key ID `A577A831F033A424`):

```
RWQkpDPwMah3pVeZiTX6XmH6wp6SQLCpmPu1w6hkbPiRuEhSJZ+2ohW4
```

## Updates

PandoraBox checks this page for a new version shortly after it starts and then every few hours. When there is one, it shows a banner and a notification; nothing is installed until you click **Update now**, and never during a transfer. You can turn automatic checks off in **Settings**. An update that is not signed with the key above, or that is older than the version you have, is refused.

## Feedback and help

This is a beta, and your feedback shapes it.

- **Something went wrong or could be better?** [Open an issue](../../issues/new/choose). Please don't include your sharing keys, file names or anything private.
- **Found a security problem?** Please report it privately, not in an issue: see [SECURITY.md](SECURITY.md).

## Licence

PandoraBox is licensed under the [Apache License 2.0](LICENSE). It includes open-source components under their own licences, listed in the third-party notices that come with each release.
