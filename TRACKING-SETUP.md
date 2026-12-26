# Shipment tracking with Google Sheets

## One-time setup (about 10 minutes)
1. Using the client's Google account, create a new Google Sheet, e.g. "Bisht Shipments".
2. Extensions > Apps Script. Delete the sample code, paste all of `apps-script/Code.gs`, Save.
3. Choose the function `setup` in the toolbar, press Run, and allow access. A "BRL Shipment Tracking" tab appears.
4. Deploy > New deployment > type "Web app". Execute as: **Me**. Who has access: **Anyone**. Deploy.
5. Copy the Web app URL (ends in `/exec`).
6. On GitHub, edit `wrangler.jsonc`: paste it between the quotes of `"TRACK_URL": ""`. Commit. Cloudflare redeploys.

Keep the Sheet itself private. Do not share it with "Anyone with the link".

## Daily use
One row per shipment: LR_Number (e.g. BRL-1001), Phone_Last4, Customer_Name, Origin, Destination, Mode, Vehicle_AWB, Current_Status, Expected_Delivery. Do not rename the headings. Changes show on the website at once.

Customers enter the LR number and the last 4 digits of the mobile number.

If you edit the script later: Deploy > Manage deployments > Edit > Version: New version.
