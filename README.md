# Assessment SSO Linking Flow

Links a student's Topin login (email) to their NxtWave Learning Platform account (mobile number), once, so their assessment results reach the right profile.

## Open the prototype

Download the repo and open `index.html` in a browser. Nothing to install.

It adapts to phones: open the same page on a phone to see the mobile version.

Click the round icon at the bottom left to switch between student cases:

| Case | What happens |
|---|---|
| New Student | Topin login, NxtWave login, confirm, linked, Topin login again, assessment |
| Already Linked | Topin login, then straight to the assessment |
| Already Logged In on Browser | NxtWave login is skipped, then a page to check the account carefully: switch account, or confirm it is your own and link |
| Has Two Mobile Numbers | Logs in with the second number, sees it on confirm, switches and logs in with the primary one |
| Linked to Another Email | NxtWave login, then two quick questions that lead to one fix: log in with the linked email, log in with another number, or report to support |

The same menu has **User Flow**, which opens the full flow diagram. Click it again to go back.

## What is in here

- `index.html`: the clickable prototype
- `screens/`: each screen on its own, plus the user flow diagram
- `screenshots/`: a picture of each screen (1440x900), with phone versions (360 wide) in `screenshots/mobile/`
- `assets/`: WaveKit Topin tokens (terracotta, used on mobile), the TF Design System blue theme (used on desktop), logos and the small script that runs the prototype

## Notes

- All names, emails and phone numbers are sample data.
- The OTP steps are simplified; any click moves forward.
- `07-assessment-home` is a stand-in for the live assessment page.
- `[support contact]` in the confirmation email still needs the real contact.
