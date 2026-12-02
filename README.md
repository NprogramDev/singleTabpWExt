# The Single Tab per Window Extention (singleTabpWExt)
is a simple firefox extension to remove tabsupport. Only one tab per window is allowed and the tab bar is removed so the top bar and the url are merged.
To remove the tab bar on the top, add the following userChrome.css code:

```css
/*Thanks to ChatGPT for generating this:*/
/* Hide native tab bar */
#TabsToolbar {
    visibility: collapse !important;
}

/* Make room for GNOME window controls */
#nav-bar {
    margin-top: 0 !important;
    margin-bottom: 0 !important;
    padding-right: 100px !important;
    min-height: 42px !important;
    height: auto !important;
    align-items: center !important;
}

/* Move minimize, maximize and close buttons into navbar */
#nav-bar > .titlebar-buttonbox-container {
    display: flex !important;
    position: absolute !important;
    right: 0 !important;
    top: 0 !important;
    height: 100% !important;
    align-items: center !important;
}

/* Make sure the URL bar isn't vertically cropped */
#urlbar-container {
    min-height: 32px !important;
    height: auto !important;
}

#urlbar {
    min-height: 32px !important;
}
```