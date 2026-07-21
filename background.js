chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: "calculate-with-electri-terminal",
      title: "Calculate with Electri Terminal",
      contexts: ["selection"]
    });
  });
});

chrome.contextMenus.onClicked.addListener(async (info) => {
  if (info.menuItemId !== "calculate-with-electri-terminal" || !info.selectionText) {
    return;
  }

  await chrome.storage.local.set({
    pendingSelection: info.selectionText,
    lastMode: "wire"
  });

  try {
    await chrome.action.openPopup();
  } catch (error) {
    await chrome.tabs.create({
      url: chrome.runtime.getURL("popup.html")
    });
  }
});
