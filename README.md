# Buster Access

A keyboard-accessibility fork of Buster for Chrome and Edge. Click its toolbar button to scroll to and focus a visible reCAPTCHA. Use the widget's controls to choose an audio challenge if one is available, then enter the answer yourself. The button shows **OK** when it focuses a frame, **—** when it finds none, and **!** on a browser-restricted page. Its tooltip gives the status in words.

The search covers visible reCAPTCHA checkbox and challenge frames embedded directly in the current document. It prefers an open challenge. Widgets inside other frames or shadow roots are outside its scope.

## Install

Download and extract the release ZIP. In Chrome or Edge, open the extensions manager, turn on Developer mode, choose **Load unpacked**, and select the extracted folder containing `manifest.json`. Pin **Buster Access** to use it from the toolbar. To use a keyboard shortcut, assign one under **Keyboard shortcuts** in the extensions manager.

## Security review

The installable extension consists of `manifest.json` and a single readable script, `background.js`. The release also includes this README and the license. There is no build step or dependency installation. Inspect the files directly and compare the ZIP with the SHA-256 digest in the release.

Chrome grants temporary access to the current tab when you invoke the action. The script checks iframe URLs and visibility in the top document. It scrolls, moves focus, and updates the toolbar status. It does not enter or submit answers. The manifest requests no persistent host access, storage, native messaging, or network services.

Forked from [Buster 3.4.2](https://github.com/dessant/buster/tree/b445e435f2c9c95d7c8c680d647c97a2dde8aa05), copyright 2018–2026 Armin Sebastian. Modified December 2, 2026. Distributed under [GPL-3.0-only](LICENSE).
