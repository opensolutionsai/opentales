# StoryVerse - Documentation

## Overview
StoryVerse is a premium, daily story publishing platform. It features a glassmorphism design, dark mode, and a dynamic content loading system.

## How to Write & Publish Stories
The website loads stories dynamically from `stories.json`. You do not need to edit HTML files to add new stories.

### 1. Open `stories.json`
Located at the root of the project folder.

### 2. Add a New Story Object
Add a new entry to the main array. Use the following template:

```json
{
  "id": "unique-story-id",
  "title": "Story Title",
  "author": "Author Name",
  "language": "English",
  "cover": "URL to image or local path (e.g., images/cover.jpg)",
  "summary": "Short description of the story.",
  "tags": ["Genre1", "Genre2"],
  "date": "YYYY-MM-DD",
  "parts": [
    {
      "title": "Chapter 1",
      "content": [
        { "type": "text", "value": "Paragraph text here." },
        { "type": "image", "value": "URL or path to image" },
        { "type": "text", "value": "Next paragraph..." }
      ]
    }
  ]
}
```

### 3. Save
Once saved, the website will automatically display the new story on the Home and Search pages.

---

## Authentication System (Login/Signup)
The website uses **Google Sheets** as a database via **SheetDB**.
All user data is **End-to-End Encrypted** before being sent to the sheet.

### Backend Setup
1. Create a Google Sheet.
2. Add the following headers in the first row:
   - `special_id`
   - `account_name`
   - `username`
   - `email`
   - `password`
3. Connect the sheet to [SheetDB.io](https://sheetdb.io).
4. Use the API URL in `auth.js`.

### Security Details
- **Email**: Hashed (SHA-256) for secure lookup.
- **Password**: Hashed (SHA-256) for verification.
- **Personal Data**: `account_name` and `username` are encrypted using AES-256 before storage.
- The Google Sheet only sees encrypted strings, ensuring privacy.
