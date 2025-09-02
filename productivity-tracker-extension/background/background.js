let siteTimes = {};
let currentTabId = null;
let currentStartTime = Date.now();

chrome.tabs.onActivated.addListener(async (activeInfo) => {
    await saveTime();
    currentTabId = activeInfo.tabId;
    currentStartTime = Date.now();
});

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (tab.active && changeInfo.status === "complete") {
        await saveTime();
        currentTabId = tabId;
        currentStartTime = Date.now();
    }
});

async function saveTime() {
    if (currentTabId !== null) {
        let [tab] = await chrome.tabs.query({active: true, currentWindow: true});
        if (tab && tab.url) {
            let url = new URL(tab.url);
            let domain = url.hostname;
            let duration = Math.floor((Date.now() - currentStartTime) / 1000);
            if (duration > 0) {
                chrome.storage.local.get(['siteTimes'], (result) => {
                    let times = result.siteTimes || {};
                    if (!times[domain]) times[domain] = 0;
                    times[domain] += duration;
                    chrome.storage.local.set({siteTimes: times});
                });
            }
        }
    }
}
