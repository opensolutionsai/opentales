# StoryVerse JSON Guide

This document outlines the structure and rules for adding stories to the `stories.json` file.

## File Structure

The `stories.json` file contains an array of story objects.

```json
[
  {
    "id": "unique-story-id",
    "title": "Story Title",
    "author": "Author Name",
    "language": "Language",
    "cover": "image-url-or-path.jpg",
    "summary": "Brief description of the story.",
    "tags": ["Tag1", "Tag2"],
    "date": "YYYY-MM-DD",
    "parts": [
      {
        "title": "Chapter Title",
        "requiresAuth": false, 
        "audio": "path/to/audio-file.mp3",
        "content": [
          { "type": "text", "value": "Paragraph text..." },
          { "type": "image", "value": "image-path.jpg" }
        ]
      }
    ]
  }
]
```

## Fields Description

### Story Object
| Field | Type | Description |
|-------|------|-------------|
| `id` | String | **Required**. A unique identifier for the story (e.g., "story-1"). |
| `title` | String | **Required**. The main title of the story. |
| `author` | String | **Required**. Name of the author. |
| `language` | String | **Required**. Language of the story (e.g., "English"). |
| `cover` | String | **Required**. URL or local path to the cover image. |
| `summary` | String | **Required**. A short teaser or summary. |
| `tags` | Array | List of genre tags (e.g., ["Mystery", "Sci-Fi"]). |
| `date` | String | Publish date in YYYY-MM-DD format. |
| `parts` | Array | **Required**. List of story chapters/parts. |

### Part Object
| Field | Type | Description |
|-------|------|-------------|
| `title` | String | **Optional**. Title of the chapter/part. |
| `requiresAuth` | Boolean | **Optional**. If `true`, the content is hidden for non-logged-in users. Default is `false`. |
| `audio` | String | **Optional**. URL or path to the audio narration file for this part. |
| `content` | Array | **Required**. List of content blocks. |

### Content Block Object
| Field | Type | Description |
|-------|------|-------------|
| `type` | String | Either `"text"` or `"image"`. |
| `value` | String | The actual text content or the image path. |

## Features

### 1. Premium/Locked Content
To make a chapter exclusive to logged-in users, add `"requiresAuth": true` to the part object.
```json
{
  "title": "Secret Chapter",
  "requiresAuth": true,
  "content": [...]
}
```

### 2. Audio Player
To add an audiobook player to a chapter, add the `"audio"` field with the file path.
```json
{
  "title": "Chapter 1",
  "audio": "audio/chapter1.mp3",
  "content": [...]
}
```
The player is custom-built, prevents easy downloading, and tracks playback progress automatically.

### 3. Images
You can insert images between text paragraphs by using the `"image"` type block.
```json
{ "type": "text", "value": "..." },
{ "type": "image", "value": "images/scene.jpg" },
{ "type": "text", "value": "..." }
```
