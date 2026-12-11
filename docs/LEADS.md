# Collecting leads for free (Google Sheet)

1. Create a Google Sheet. Open Extensions > Apps Script and paste `docs/lead-sheet.gs`.
2. Deploy > New deployment > type "Web app". Execute as: Me. Who has access: Anyone. Copy the Web app URL.
3. Paste that URL into `enquiryEndpoint` in `js/config.js`, commit and push.

The first time you deploy, Google asks you to authorise the script (it needs to edit the sheet and send email). Click Advanced > Go to project > Allow.

Every quote enquiry (name, phone, email, city, products) then lands as a row in the sheet and is emailed to adityabansal2910@gmail.com, so your phone notifies you straight away.
