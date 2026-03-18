# React Frontend - Contact Form Integration with Flask Backend

This file shows how the React Contact form integrates with the Flask backend.

## Updated handleSubmit() in Contact.jsx

```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  
  // Send form data to Flask backend
  const apiUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000';
  
  fetch(`${apiUrl}/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
  })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        console.log('Form submitted successfully:', data);
      } else {
        console.error('Form submission failed:', data.error);
      }
    })
    .catch(error => console.error('Error submitting form:', error));

  setSubmitted(true);
  setTimeout(() => setSubmitted(false), 3000);
  setFormData({ name: '', email: '', subject: '', message: '' });
};
```

## Environment Variables for React

Create a `.env.local` file in your React project root to configure the backend URL:

```env
# Development
REACT_APP_BACKEND_URL=http://localhost:5000

# Production (when deployed)
# REACT_APP_BACKEND_URL=https://api.intoany.ru
```

## How It Works

1. **Form Submission**: User fills out the form (name, email, subject, message) and clicks submit.

2. **Fetch Request**: The form data is sent as JSON to the Flask backend's `/contact` endpoint using `fetch()`.

3. **Backend Processing**:
   - Flask validates all required fields
   - Constructs an email with the form data
   - Sends the email via SMTP to the website owner
   - Returns `{ "success": true }` on success or `{ "success": false, "error": "..." }` on failure

4. **User Feedback**: A success message displays for 3 seconds, and the form resets.

## Testing Locally

### Step 1: Start Flask Backend

```bash
cd backend

# Windows CMD
venv\Scripts\activate
python app.py

# Windows PowerShell
venv\Scripts\Activate.ps1
python .\app.py

# macOS/Linux
source venv/bin/activate
python app.py
```

Expected output: `Running on http://127.0.0.1:5000`

### Step 2: Start React Frontend

```bash
npm run dev
```

Expected output: `Local: http://localhost:5173`

### Step 3: Test the Contact Form

1. Open `http://localhost:5173` in your browser
2. Go to the Contact page
3. Fill in the form with test data
4. Click "Send Message"
5. Check your email (intoany@vk.com) for the submission

## Troubleshooting

### CORS Error
If you see `Access to XMLHttpRequest blocked by CORS policy`:
- Ensure Flask is running on `http://localhost:5000`
- Verify `.env` is properly configured
- Check `REACT_APP_BACKEND_URL` in your React `.env.local`

### Email Not Received
- Check your `.env` has correct SMTP credentials
- Verify `RECEIVER_EMAIL` is correct
- Check spam/junk folder
- Look at Flask terminal for error messages

### Form Data Not Sending
- Open browser DevTools → Network tab
- Check if the request to `/contact` is being made
- Verify the response status and error message
- Check React console for JavaScript errors
