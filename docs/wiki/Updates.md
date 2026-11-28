# Stați updates

**Updated on** November 28, 2026 · **Updated by** Codex for Stați

Published downloads are listed at [Stați releases](https://github.com/markusciani/stati-releases/releases). This page also documents development builds so you can tell when the instructions require a preview.

| Build or platform | Change and status |
| --- | --- |
| iPhone and iPad development build 83 | Uses the new layered Stați app icon. The signed build passed verification. Physical installation is pending. |
| iPhone and iPad development build 82 | Corrects the beta Home Screen name to Stați and uses the layered Stați app icon. Installed and launched on an iPhone 18 Pro. |
| Ilumin8 profile and service access preview | The signed-in Stați scanner verifies the first name and profile photo for Ilumin8. The operator can grant song, slide, or stage-timer access and restrict a participant for the current service. The phone and tablet build requires physical verification. [Connection guide](https://github.com/Hapi-Products/stati/wiki/Connect-a-Computer#use-the-ilumin8-clicker) |
| Ilumin8 connection | Ilumin8 0.1.8 can pair a Stați account, import an approved song library, and publish lyrics for worship phones and tablets. The Stați web scanner can open Ilumin8’s approved local clicker. Native iPhone and iPad scanner changes are included in development build 81. The physical-device workflow still needs verification. [Connection guide](https://github.com/Hapi-Products/stati/wiki/Connect-a-Computer#connect-ilumin8) |
| iPhone and iPad development build 81 | Adds the File Providers tile grid, computer selection below the title, and Drive-wide folder search in Google Picker. Native Files previews documents from Apple’s Files picker. The Stați scanner can share a verified profile when connecting to Ilumin8. Signed and simulator builds passed. Installed on the development iPhone and iPad with bundle version 81 read back. The iPhone launch succeeded and the owner confirmed the iPad opens. Signed-in Google selection and end-to-end Ilumin8 clicker use still need verification. |
| iPhone and iPad development build 79 | Redesigns File Providers with the selected computer at the top, a dedicated Google Drive card, and a clear primary action. On iPhone, administrators can change or disconnect an approved folder from the card’s options menu. Installed on both physical development devices. |
| Google Drive server fix | Fixes a Cloudflare request error that blocked folder approval and other Drive requests. Build 78 can use the fix. |
| iPhone and iPad development build 78 | When linking a Google account, File Providers opens Google’s picker filtered to the exact folder approved for the selected computer. An administrator chooses the folder on iPhone for its first approval. The server is live and build 78 is installed on both physical development devices. A signed-in picker test is pending. |
| iPhone and iPad development build 77 | Adds File Providers in Features. iPhone administrators approve a Google Drive folder and set account limits per person and computer. Installed on both physical development devices. The account limits are live on the server. Signed-in Google selection and delivery to a presentation computer still need a device check. |
| Google Drive song imports | Direct imports use a folder approved for the selected computer. The sign-in callback was verified in production. Build 77 moves folder approval to File Providers on iPhone. |
| iPhone and iPad development build 76 | Adds a link button with confirmation for rejoining a live leader and an option to hide the iPhone clicker preview. Installed on a physical iPhone and iPad on November 14, 2026. The clicker server update is pending. |
| iPad development build 75 | Shows the selected group’s leader and members in a dedicated roster. Edit names or membership and remove groups from Manage groups. Opening the group editor leaves no draft until you make an edit. Verified in the iPad simulator. |
| iPad development build 74 | Restores Recents to the top navigation and sidebar. The group name becomes the page title, with a members icon in the navigation bar. Group options contains removal and access to unfinished edits. Installed and launched on a physical iPad. Direct Google Drive import requires server and Google OAuth setup. |
| iPad development build 73 | Shows text in the top tabs and icons with names in the sidebar. The Groups page names the current group and supports choosing a photo before sharing. Installed and launched on a physical iPad. |
| iPhone and iPad development build 70 | Stop Leading closes the iPad song reader, and late updates from the session you stopped no longer reopen it. Installed and launched on a physical iPad. |
| iPhone and iPad development build 69 | Uses text-only iPad navigation tabs, icon-only iPad reader actions, and an icon-only Live Clicker shortcut on iPhone. Installed and launched on physical iPhone and iPad. |
| iPhone and iPad development build 68 | Opens PDFs and images as editable chord charts. Transposes the chart and lets the assigned service leader save a default key for a song appearance. Installed and launched on physical iPhone and iPad. |
| iPhone and iPad development build 67 | Connects Live Activity to the current worship song and refreshes on live changes while Stați is open. Expired clicker activities show Updates paused. File actions use icons. Installed on physical iPhone and iPad. |
| iPhone and iPad development build 66 | Shows text beside the main iPad song toolbar controls and the iPhone Live Clicker button. Installed and launched on both physical devices. |
| iPhone and iPad development build 65 | Opens, links, and unlinks files from one Notes menu. Shortens the live page fallback and reduces the tablet’s live page read to one database call with the updated server. Installed on both physical devices. |
| iPhone and iPad development build 64 | Adds the ten-second Clicker Test, swipe and page jump on iPhone, green and red changes to saved sets, and paged PDF and inverted file reading on iPad. The test and page jumps require the updated server. The server update is live, and build 64 was installed and launched on a physical iPhone and iPad on November 13, 2026. |
| iPhone and iPad development build 63 | Adds the iPad Service ready check, offline running orders, Back to Live, and search that prioritizes exact versions from the current service. Moves Recents into Browse, Link Notes into Reader options, and Pause Builds into Profile → Features on iPhone. Clicker connection status requires the accompanying server update. |
| iPhone and iPad development build 62 | Uses the confirmed page immediately after a clicker tap. The accompanying server update reduces database round trips for live pages and individual songs. |
| iPhone and iPad development build 61 | Places Close at the far left of the iPad song reader, with a gap before the separate Song Selector button. |
| iPhone and iPad development build 60 | Delivers live reader changes over Stați’s existing connection, with periodic checks as a fallback. Requires the updated server. |
| iPhone and iPad development build 59 | Adds live page previews, arrow placement and toolbar Retry on iPhone. On iPad, lead a song from Browse without an active service, use the larger live dot and separate glass Help button, and choose whether Focus hides the status bar. |
| iPhone and iPad development build 58 | Adds an iPhone clicker for the live worship reader and a Live Activity that reopens it. Requires the updated server. [Live Clicker guide](https://github.com/Hapi-Products/stati/wiki/iPhone#use-iphone-as-a-live-clicker) |
| Build 57 and release tools | The server now holds releases during a scheduled or selected service. On an updated iPhone, administrators can manually pause and resume from [Send](https://github.com/Hapi-Products/stati/wiki/iPhone#pause-builds-during-service). |
| iPhone and iPad development build 56 | On iPad, keeps the idle service dot gray, adds a Link Notes icon to the song toolbar, and expands the in-app wiki guides. See [Song reader help](https://github.com/Hapi-Products/stati/wiki/Song-Reader#get-help-in-portrait-or-landscape). |
| iPhone and iPad development build 55 | Keeps the live service indicator’s green, red, and gray colors in the iPad toolbar. |
| iPad development build 53 | Adds a live worship reader for the active service and named group. The server access checks and simulated PDF page following passed. |
| iPhone and iPad development build 52 | Uses the selected accent in guide and preview controls, puts Focus at the bottom right, matches the PDF reader to the app theme, and asks before enabling Developer Mode. |
| iPhone and iPad development build 51 | Wiki guide controls and highlights use neutral colors by default and follow the selected Stați accent. |
| iPhone and iPad development build 50 | Adds opt-in Developer Mode for Stați shortcuts, icons in Account and Features, a 24-hour diagnostic log, and an in-app private report form. Installed and checked on a physical iPad. Live report delivery requires server setup. |
| iPhone and iPad development build 49 | Opens the service picker from Siri or the song menu. Drag a catalog song into the running order and save. Diagnostics reports Siri AI preview requirements. |
| Windows preview 46 | Adds a song library folder picker for folders such as Lyrics synced by Google Drive for desktop. |
| Windows preview 44 | Adds signed-in Tasks and Groups pages with task notes, member lists, and shared file listings. |
| iPhone and iPad development build 48 | Stazi Beta uses a fixed blue icon and accent. Removes the beta switch and iPad Recents search. Combines the reader controls in one glass bar and improves tap and drag on the slide text slider. |
| iPhone and iPad development build 46 | Moves Siri and reader preferences into Stați. Adds in-app diagnostics and GitHub report drafts, a clear-history action in iPad Recents, and group switching inside the Groups tab. Group managers can remove a worship group while retaining its records. |
| iPhone and iPad development build 45 | Adds pop-up guides beside iPad controls, a two-column Features layout, smoother text resizing, and direct service toolbar actions. What’s New includes the recent builds again. |
| iPhone and iPad development build 43 | Adds the iPad Features page in Apple Settings, a slide text size slider and a Clicker switch. Registers the optional Siri AI library search action for compatible devices. Installed and launched on an iPad running iPadOS 27.3. The search action was tested with sample songs in the simulator. |
| iPhone and iPad development build 42 | Adds built-in Worship settings and song reader help on iPad. |
| iPhone and iPad development build 41 | Restores Worship controls in the app and mirrors them to Apple Settings on iPad. |
| iPhone and iPad development build 40 | Removes Hymnary. Send remains on iPhone and the iPad Songs toolbar focuses on the library. |
| iPhone and iPad development build 39 | Sets the minimum OS to iOS or iPadOS 26.3. |
| Windows | Use the releases page for downloadable versions. See the [Windows guide](https://github.com/Hapi-Products/stati/wiki/Windows) for the service and ProPresenter workflows. |
| macOS | Local Apple silicon previews are under development. |
| Android | The Android package uses the shared web experience. Dedicated tablet editions are planned. |

[Home](https://github.com/Hapi-Products/stati/wiki)
