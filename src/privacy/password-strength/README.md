# password-strength

Scores a password on the device with `@zxcvbn-ts/core` (MIT), which looks for dictionary words, names,
keyboard patterns, dates, repeats and common substitutions instead of just counting character types.

- `checkPasswordStrength(password, { userInputs })` returns score 0-4, a label, guess estimate, entropy bits,
  four crack-time scenarios, a warning and suggestions in plain English.
- The estimator and its dictionaries (`language-common`, `language-en`, several MB) are loaded with
  `import()` on the first call and cached, so pages that never score a password do not download them.
- Limit: English dictionaries only. The password never leaves the device.
