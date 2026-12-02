
function createTab(dat){
    if(dat.url === ""){
        dat = {};
    }
    browser.windows.create(dat).catch((err) => {
            alert("Missing permission to create new window:" + err);
        });
}
async function getDupeURL(tabUrl){
    const { defaultUrl,dontCopy,baseUrl } = await browser.storage.local.get({ defaultUrl: "",dontCopy: false, baseUrl: false });
    console.log(defaultUrl,dontCopy,baseUrl);
    if(defaultUrl.length !== 0) return defaultUrl;
    if(dontCopy){return "";}
    if (baseUrl && tabUrl) {
    try {
        return new URL(tabUrl).origin;
    } catch {
        return "";
    }
}
    return tabUrl;
}
async function errorTabOpen(){
    const {windowOpen} = await browser.storage.local.get({windowOpen: false});
    if(windowOpen){
        console.error("Could not duplicate window!");
        return;
    }
    createTab({});

}
browser.tabs.onCreated.addListener(async (tabHandle)=>{
    if(tabHandle.index !==  0){
            createTab({tabId: tabHandle.id});
    }
});
browser.action.onClicked.addListener(async (tab) => {
        let url = tab.url;
        url = await getDupeURL(url);
        let dat = url.length === 0 ? {} : {url: url}
        browser.windows.create(dat).catch((err)=>{
            errorTabOpen();
        });
    
});
