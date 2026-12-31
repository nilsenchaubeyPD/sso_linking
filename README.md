# Assessment SSO Linking Flow

Links a student's Topin login (email) to their NxtWave Learning Platform account (mobile number), once, so their assessment results reach the right profile.

## Open the prototype

Download the repo and open `index.html` in a browser. Nothing to install.

It adapts to phones: open the same page on a phone to see the mobile version.

Click the round icon at the bottom left to switch between student cases:

| Case | What happens |
|---|---|
| New Student | Topin login, NxtWave login, confirm, linked, Topin login again, assessment |
| Already Linked | NxtWave login, confirm, then **Link My Account** shows that the account is already linked, then asks if the linked email is theirs: yes logs them in with that email, no tells them someone else may have linked it |
| Linking Failed | NxtWave login, confirm, then **Link My Account** fails, for example on a weak internet connection. **Try Again** links the account |

The same menu has **User Flow**, which opens the full flow diagram. Click it again to go back.

## What is in here

- `index.html`: the clickable prototype
- `screens/`: each screen on its own, plus the user flow diagram
- `screenshots/`: a picture of each screen (1440x900), with phone versions (360 wide) in `screenshots/mobile/`
- `assets/`: the design tokens and the TF Design System blue theme (used on desktop and mobile), logos and the small script that runs the prototype

## Notes

- All names, emails and phone numbers are sample data.
- The OTP steps are simplified; any click moves forward.
- `07-assessment-home` is a stand-in for the live assessment page.
