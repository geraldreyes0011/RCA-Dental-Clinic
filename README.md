# RCA Dental Clinic website

Static website with no build step. Upload this folder to any web host.

- `index.html`: all content, SEO tags and structured data
- `assets/styles.css`: design (brand colours are the variables at the top)
- `assets/main.js`: menu, comparison slider, gallery, booking request, holiday dates
- `assets/img`, `assets/fonts`: optimised images and self-hosted fonts

## The two Facebook links

| Link | Result |
| --- | --- |
| facebook.com/rcadentalclinic | Official RCA page. The clinic's Google Maps listing links to it and shows the same phone number. |
| facebook.com/share/1Eiyrjjy26 | Opens **Prestige Dental Clinic, Lahug**, a different business. Nothing from it is used here. |

## Where the facts came from (checked December 18, 2026)

| Fact | Source |
| --- | --- |
| G/F ABC Plus Hotel and Homes, Salinas Drive, Lahug, across USPF, beside AA BBQ | Facebook posts and cover photo, Google Maps pin |
| 0917 169 5409, rcadentalclinic@gmail.com | Facebook intro, Google Maps (phone) |
| Monday to Saturday 10 AM to 6 PM, Sunday by appointment, walk-ins welcome | Facebook posts |
| 16 services | "Dental Services" posters (June 24 and October 21, 2026) |
| Card, bank transfer and QR Ph | Facebook post, September 20, 2026 |
| Closed December 24, 25, 31 and January 1 | Holiday advisory, December 10, 2026 |
| 5.0 from 15 reviews / 100% from 12 reviews | Google Maps / Facebook |
| Dr. Razone Cabigas-Abenoja | Patient review, November 4, 2026, and clinic certificates |
| Southwestern University, oral surgery training | Framed certificates in the clinic's own photos |
| "Sparkling Smiles Start Here" | Slogan on the clinic's poster |
| Experience with children who have autism | Clinic's reply to a review, July 20, 2026 |
| Quotes | Facebook reviews, shortened but not reworded |

## Confirm with the clinic before launch

1. **Photo consent.** Written consent for the child in the dental chair (from a parent), for the before and after cases, the extraction photo and the opening night group photo.
2. **Dentist details.** Preferred name, title and credentials. The certificates were read from a photo.
3. **Review quotes.** Permission to show the reviewers' full names.
4. **Original photos.** Reception, treatment room and chair images are lower resolution than the rest.
5. **Implants.** One September post mentions implants, but neither service poster lists them, so they are left out.

## At launch

- Add `<link rel="canonical">` and `og:url` with the real domain, and make `og:image` a full URL.
- The holiday notice hides itself after January 1, 2027. Add future closed dates at the top of `assets/main.js`.
- Update the review figures from time to time.
- The booking form stores nothing. It prepares a message that the patient sends by Messenger, text or email. Send one real test through each.
