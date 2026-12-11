# Collecting leads for free (Google Sheet)

1. Create a Google Sheet. Open Extensions > Apps Script and paste `docs/lead-sheet.gs`.
2. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Copy the Web app URL.
3. Paste that URL into `enquiryEndpoint` in `js/config.js`, commit and push.

Every quote enquiry (name, phone, email, city, products) then lands as a row in the sheet.
