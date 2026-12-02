
        const defaultURL_e = document.getElementById("defaulturl");
        const dontCopy_e = document.getElementById("dontCopy");
        const windowOpen_e = document.getElementById("windowOpen");
        const baseUrl_e = document.getElementById("baseUrl");
        const saveLabel_e = document.getElementById("saveLabel");
        const changeHotkeys_e = document.getElementById("changeHotkeys");
        async function init(){
        const { defaultUrl,dontCopy,baseUrl,windowOpen } = await browser.storage.local.get({ defaultUrl: "",dontCopy: false, baseUrl: false, windowOpen: false });
                    defaultURL_e.value=defaultUrl;
                dontCopy_e.checked = dontCopy;
                baseUrl_e.checked = baseUrl;
                windowOpen_e.checked = windowOpen;

    }
        function changeSaved(sv){
            console.log("Saved:" ,sv);
            saveLabel_e.innerText = "Saved changes!"
            setTimeout(()=>saveLabel_e.innerText = "",3000);
        }

        defaultURL_e.onchange = (async (ev)=>{
            const url = defaultURL_e.value.trim();
            await browser.storage.local.set({ defaultUrl: url });
            changeSaved("dURL");
        });
        dontCopy_e.onchange = (async (ev)=>{
            await browser.storage.local.set({ dontCopy: dontCopy_e.checked});
            changeSaved("dont");
        })

        windowOpen_e.onchange =(async (ev)=>{
            await browser.storage.local.set({ windowOpen: windowOpen_e.checked});
            changeSaved("window");
        })

        baseUrl_e.onchange =(async (ev)=>{
            await browser.storage.local.set({ baseUrl: baseUrl_e.checked});
            changeSaved("baseUrl");
        })
        hotkeys_e.onclick = ()=>{
            saveLabel_e.innerText = "Type in \"about:keyboard\" into your url bar and change the hotkeys you want. e.g. set new window to ctrl+t and remove new tab hotkey"
        }
init()
