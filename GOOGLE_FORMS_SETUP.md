# Google Forms Integration Setup - Destination Whisky

Your Google Form is already created! Here's how to complete the integration:

## Your Form Details
- **Form URL**: https://docs.google.com/forms/d/e/1FAIpQLSeT2TOpqwvf_5MDi_nBh6Du4DqJnKbN0HuYa9D_pJ9h1aPixQ/viewform
- **Form ID**: `1FAIpQLSeT2TOpqwvf_5MDi_nBh6Du4DqJnKbN0HuYa9D_pJ9h1aPixQ`

## Final Step: Get the Email Field ID

1. Open your Google Form: https://docs.google.com/forms/d/e/1FAIpQLSeT2TOpqwvf_5MDi_nBh6Du4DqJnKbN0HuYa9D_pJ9h1aPixQ/viewform
2. Right-click on the email input field and select "Inspect Element"
3. Look for the `name` attribute in the HTML - it will be something like `entry.123456789`
4. Copy that entry ID
5. Replace `entry.123456789` in `components/hero-section.tsx` with your actual field ID

## View Responses
- Go to your Google Form
- Click the "Responses" tab to see submitted emails
- You can also link it to a Google Sheet for easier management

## Testing
Once you update the field ID, test the form to make sure emails are being collected properly in your Google Form responses.

## Current Status
✅ Form URL integrated  
⚠️ Need to update email field ID (see steps above)
