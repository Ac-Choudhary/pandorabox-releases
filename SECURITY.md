# Security policy

## Reporting a problem

Please report security problems **privately**: on this repository, open the **Security** tab and choose **Report a vulnerability**. Only the maintainer can see the report. Please don't open a public issue for security problems.

Helpful details: the PandoraBox version (shown at the bottom of the app window), your Windows version, what you did, what happened, and why it matters. Please don't include real sharing codes, files or personal data.

You will get an answer within 7 days. Please give us a reasonable time to release a fix before you talk about the problem publicly; we will credit you in the release notes if you wish.

## Supported versions

Only the latest release is supported. PandoraBox updates itself, so a fix reaches everyone through the normal update.

## How releases are protected

- Every installer is signed with PandoraBox's update key (minisign, key ID `A577A831F033A424`, public key in the [README](README.md#check-the-download-optional)). The app installs an update only if it carries this signature, if the version inside the signature matches the version offered, and if it is newer than the installed one.
- Each release lists SHA-256 checksums in `SHA256SUMS.txt`.
- The installers are not yet Authenticode-signed (Windows shows "Unknown publisher"); see the README.
