# Smart Apply
One profile. Multiple applications. A browser extension (Chrome, Edge, Brave) that fills job forms after you review the matches.

## Install
1. Download this repository (Code > Download ZIP) and unzip it.
2. Open `chrome://extensions`, `edge://extensions` or `brave://extensions`.
3. Turn on Developer mode, click **Load unpacked**, and choose the folder.

## Use
Click the icon, set a master password, fill in a profile, open a form, **Scan this page**, check the matches, then fill.
To try `smart_apply_application_demo.html`, enable "Allow access to file URLs" in the extension's details.

## Privacy
Profiles are encrypted (AES-GCM, PBKDF2) and kept only on your device. Nothing is sent anywhere. Closing the popup locks it.
It never submits forms or touches CAPTCHA, OTP or passwords. Never commit real personal data.

## Limits
Early version. Not yet included: other document uploads, import/export, history, extra education records, forms inside iframes.
Some sites will need their own matching rules.

## License
MIT (see LICENSE)
