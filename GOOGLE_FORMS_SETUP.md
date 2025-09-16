# Google Forms Integration Setup

To collect emails with Google Forms, follow these steps:

## 1. Create a Google Form
1. Go to [Google Forms](https://forms.google.com)
2. Create a new form titled "Destination Whisky Waitlist"
3. Add an email question (make it required)
4. Set the form to collect email addresses

## 2. Get the Form URL and Field ID
1. Click "Send" and copy the form URL
2. Extract the form ID from the URL (the long string after `/d/` and before `/edit`)
3. Right-click on the email field and "Inspect Element"
4. Find the `name` attribute (it will be something like `entry.123456789`)

## 3. Update the Code
Replace these values in `components/hero-section.tsx`:
- `YOUR_GOOGLE_FORM_ID` with your actual form ID
- `YOUR_EMAIL_FIELD_ID` with the entry ID you found

## 4. View Responses
- Go to your Google Form
- Click "Responses" tab to see submitted emails
- Optionally link to a Google Sheet for easier management

## Example URLs:
- Form URL: `https://docs.google.com/forms/d/e/1FAIpQLSe.../formResponse`
- Field ID: `entry.123456789`
