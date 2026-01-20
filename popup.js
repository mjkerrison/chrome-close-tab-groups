const status = document.getElementById('status');

function showStatus(message) {
  status.textContent = message;
  setTimeout(() => { status.textContent = ''; }, 2000);
}

document.getElementById('closeAll').addEventListener('click', async () => {
  const groups = await chrome.tabGroups.query({});
  if (groups.length === 0) {
    showStatus('No tab groups found');
    return;
  }

  for (const group of groups) {
    const tabs = await chrome.tabs.query({ groupId: group.id });
    for (const tab of tabs) {
      await chrome.tabs.remove(tab.id);
    }
  }
  showStatus(`Closed ${groups.length} group(s)`);
});

document.getElementById('ungroupAll').addEventListener('click', async () => {
  const groups = await chrome.tabGroups.query({});
  if (groups.length === 0) {
    showStatus('No tab groups found');
    return;
  }

  for (const group of groups) {
    const tabs = await chrome.tabs.query({ groupId: group.id });
    const tabIds = tabs.map(t => t.id);
    if (tabIds.length > 0) {
      await chrome.tabs.ungroup(tabIds);
    }
  }
  showStatus(`Ungrouped ${groups.length} group(s)`);
});
