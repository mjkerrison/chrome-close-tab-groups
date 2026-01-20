# Close All Tab Groups

A simple Chrome extension to quickly close or ungroup all tab groups at once.

## Features

- **Close All Groups**: Closes all tabs within tab groups (removes the tabs entirely)
- **Ungroup All**: Removes tab groupings but keeps all tabs open

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select this directory

## Usage

Click the extension icon in your toolbar to see two options:
- **Close All Groups** - Closes all grouped tabs
- **Ungroup All (Keep Tabs)** - Removes groupings, keeps tabs open

## Limitation: Saved vs Active Tab Groups

Chrome has two types of tab groups:

1. **Active tab groups** - Currently open with visible tabs
2. **Saved tab groups** - Collapsed/dormant groups shown as pills that restore when clicked

This extension can only manage **active** tab groups. Chrome's extension API (`chrome.tabGroups`) does not provide access to saved/dormant groups.

If you have saved groups you want to remove, you'll need to either:
- Right-click each saved group pill → "Delete group"
- Or open them first (click the pill to restore), then use this extension

Unfortunately Google hasn't exposed saved tab groups to the extension API yet.

## Why?

Built for users of Claude in Chrome who accumulate many "Claude" tab groups that linger after sessions end.
