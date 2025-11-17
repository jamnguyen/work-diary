# Settings Page Guide

## Overview
The settings page allows you to customize your profile and manage your data.

## Features

### 1. **Profile Name**
- Enter and save your name
- Your name appears on the home page
- Persisted in local storage

### 2. **Avatar Management**
You have two ways to add an avatar:

#### Option A: Upload from Device
- Click "Choose File" button
- Select an image from your device (jpg, png, gif, webp, svg)
- Maximum file size: 5MB
- Image is automatically resized to 200x200px for optimal storage
- Stored as base64 in local storage

#### Option B: Use Image URL
- Enter any image URL
- Click "Set" button
- URL is validated for image file extensions
- Stored as URL (no download, loads from source)

### 3. **Avatar Display**
- Shows your avatar on home page next to title
- Shows first letter of name if no avatar
- "Remove Avatar" button to delete current avatar

### 4. **Delete All Data**
- Danger zone with red warning card
- Click "Delete All Data" button
- Confirmation modal appears with warnings
- Deletes:
  - All work sessions
  - Your name
  - Your avatar
  - All settings
- **Cannot be undone!**

## Navigation
- Settings button (⚙️) on home page header
- Settings button on navigation bar
- Settings button on statistics page
- "Back to Home" button on settings page

## Technical Details

### Image Resizing
- Uses HTML5 Canvas API
- Maintains aspect ratio
- Compresses to JPEG at 85% quality
- Maximum dimension: 200px (width or height)
- Reduces storage footprint

### Data Storage
- Redux Toolkit for state management
- Redux Persist for local storage
- All data stored in browser's localStorage
- Key: `persist:root`

### File Structure
```
store/
  - settingsSlice.ts      # Redux slice for settings
utils/
  - imageResize.ts        # Image processing utilities
app/
  - settings/page.tsx     # Settings page UI
```

## Usage Tips

1. **For best results**: Upload square images (1:1 ratio)
2. **Storage consideration**: Local file uploads are stored as base64, URLs are just links
3. **Privacy**: All data stays in your browser, nothing sent to server
4. **Backup**: Use browser's export localStorage feature before deleting data

