import Foundation

struct AppUpdate: Identifiable {
    struct Highlight: Identifiable {
        let title: String
        let detail: String
        let icon: String
        var id: String { title }
    }
    let id: Int
    let title: String
    let highlights: [Highlight]
    let details: [String]
    static let current = AppUpdate(id: 83, title: "New Stați icon", highlights: [
        Highlight(title: "A new look on your Home Screen", detail: "Stați uses the new layered icon in light, dark, and tinted appearances.", icon: "app.badge.checkmark")
    ], details: [])
    static let previous: [AppUpdate] = [
        AppUpdate(id: 82, title: "Stați name and app icon", highlights: [
        Highlight(title: "Find Stați on your Home Screen", detail: "The beta shows the Stați name and uses the layered Stați icon.", icon: "app.badge.checkmark")
    ], details: []),
        AppUpdate(id: 81, title: "Connect with Ilumin8", highlights: [
        Highlight(title: "Join Ilumin8 with your profile", detail: "Scan the Ilumin8 clicker QR from Add computer, confirm sharing your profile, then wait for approval on the computer.", icon: "qrcode.viewfinder"),
        Highlight(title: "Choose a file provider", detail: "Open Google Drive or Native Files from the provider grid. Switch computers beneath the File Providers title.", icon: "square.grid.2x2")
    ], details: []),
        AppUpdate(id: 80, title: "File Providers in native Settings style", highlights: [
        Highlight(title: "Switch computers from the title", detail: "Tap the name below File Providers, just like on Send.", icon: "desktopcomputer"),
        Highlight(title: "Search in Google Drive", detail: "When choosing a folder, search your signed-in Google Drive to find it.", icon: "magnifyingglass")
    ], details: []),
        AppUpdate(id: 79, title: "A clearer File Providers screen", highlights: [
        Highlight(title: "See your computer and Drive folder", detail: "The selected computer is at the top. Approve a folder or add an account from the Google Drive card.", icon: "externaldrive")
    ], details: []),
        AppUpdate(id: 78, title: "Find the approved Drive folder", highlights: [
        Highlight(title: "Open the matching folder", detail: "When you add a Google account, the picker shows the folder your administrator approved.", icon: "folder.badge.checkmark")
    ], details: []),
        AppUpdate(id: 77, title: "Add your file providers", highlights: [
        Highlight(title: "Google Drive in Features", detail: "Add or remove Google accounts for the presentation computer from File Providers.", icon: "externaldrive"),
        Highlight(title: "Approve access on iPhone", detail: "Administrators can approve a Drive folder and choose how many accounts each member can use.", icon: "person.badge.key")
    ], details: []),
        AppUpdate(id: 76, title: "Follow the live leader", highlights: [
        Highlight(title: "Link to the leader", detail: "Tap the link icon and confirm to rejoin the leader’s song and follow along.", icon: "link"),
        Highlight(title: "Hide the clicker preview", detail: "Open Clicker options and turn off Show slide preview to keep the page controls.", icon: "cursorarrow.click")
    ], details: []),
        AppUpdate(id: 75, title: "See who’s in your group", highlights: [
        Highlight(title: "A roster for each group", detail: "Tap the two-person icon to see the selected group’s leaders and members.", icon: "person.2"),
        Highlight(title: "Rename or manage groups", detail: "Use Manage groups to edit a group’s name or membership, remove a group, or reopen a draft.", icon: "pencil")
    ], details: []),
        AppUpdate(id: 74, title: "Recents and worship groups", highlights: [
        Highlight(title: "Recents is back", detail: "Open Recents from the top navigation or the sidebar.", icon: "clock"),
        Highlight(title: "The group name is the page title", detail: "The current group is the page title. Tap it to switch groups when you have more than one.", icon: "person.2"),
        Highlight(title: "Group members in the toolbar", detail: "Tap the two-person icon in the toolbar to see the group’s members. Authorized managers can edit members or remove the group after confirmation.", icon: "person.2"),
        Highlight(title: "Continue unfinished edits", detail: "Open Manage groups to find group names and member edits saved on this device, including interrupted saves.", icon: "pencil")
    ], details: []),
        AppUpdate(id: 73, title: "Find your worship group", highlights: [
        Highlight(title: "Clearer iPad navigation", detail: "Use text in the top tabs and icons with names in the sidebar.", icon: "sidebar.left"),
        Highlight(title: "See your current group", detail: "Switch between named groups from the top left of Groups.", icon: "person.2"),
        Highlight(title: "Add from Photos", detail: "Choose a photo from your library and review it before sharing to a group.", icon: "photo.on.rectangle")
    ], details: []),
        AppUpdate(id: 70, title: "Leave the live reader cleanly", highlights: [
        Highlight(title: "Stop leading and exit", detail: "Stop Leading closes the song and ignores late updates from the session you ended.", icon: "stop.circle")
    ], details: []),
        AppUpdate(id: 69, title: "Clearer iPad navigation", highlights: [
        Highlight(title: "Text tabs on iPad", detail: "Find Groups, Browse, and Service by name in the top navigation.", icon: "textformat"),
        Highlight(title: "Icon-only actions", detail: "The song toolbar and Live Clicker shortcut use icons.", icon: "cursorarrow.click")
    ], details: []),
        AppUpdate(id: 68, title: "Play in the right key", highlights: [
        Highlight(title: "Transpose chord sheets", detail: "Open a PDF or image as a chord chart. Change the key or correct individual chord notes.", icon: "music.note.list"),
        Highlight(title: "Save a service key", detail: "The service leader can set the default key for each song in the running order.", icon: "person.2")
    ], details: []),
        AppUpdate(id: 67, title: "Live song updates", highlights: [
        Highlight(title: "Live Activity follows the song", detail: "Stați refreshes the Live Activity when the connected worship reader changes songs.", icon: "waveform"),
        Highlight(title: "Icon-only file controls", detail: "Files use icons for navigation and preview actions.", icon: "doc.on.doc")
    ], details: []),
        AppUpdate(id: 66, title: "Clearer reader controls", highlights: [
        Highlight(title: "One Notes menu", detail: "Open, link, or unlink files from Notes in the song reader.", icon: "note.text"),
        Highlight(title: "Labeled controls", detail: "Find the Song Selector, Notes, and Live Clicker by name.", icon: "text.below.photo"),
        Highlight(title: "Quicker clicker recovery", detail: "During a live song, devices check for page changes sooner if the live connection drops.", icon: "bolt")
    ], details: []),
        AppUpdate(id: 64, title: "Rehearse the clicker", highlights: [
        Highlight(title: "Run a ten-second test", detail: "Send sample pages from iPhone and see how many the iPad acknowledges.", icon: "stopwatch"),
        Highlight(title: "Swipe or jump to a page", detail: "Use the live preview or tap the page number to choose a page.", icon: "rectangle.on.rectangle"),
        Highlight(title: "Review changes and read shared files", detail: "See what changed in the saved set. Turn PDF pages and invert PDF or image colors.", icon: "circle.lefthalf.filled")
    ], details: []),
        AppUpdate(id: 63, title: "Get ready for worship", highlights: [
        Highlight(title: "Prepare your set", detail: "Check which songs are saved and prepare the running order for offline use.", icon: "arrow.down.circle"),
        Highlight(title: "Back to Live", detail: "Return to the leader’s current song and page after browsing.", icon: "dot.radiowaves.left.and.right"),
        Highlight(title: "Find the right version", detail: "Browse puts matching songs from the current service first. Tap the clock for Recents.", icon: "music.note.list"),
        Highlight(title: "Pause Builds in settings", detail: "Administrators can pause and resume releases from Profile → Features.", icon: "pause.circle")
    ], details: []),
        AppUpdate(id: 62, title: "Quicker Live Clicker", highlights: [
            Highlight(title: "Turn pages from iPhone", detail: "Live Clicker uses the confirmed page to get ready for the next tap.", icon: "cursorarrow.click")
        ], details: []),
        AppUpdate(id: 61, title: "Separate song reader controls", highlights: [
            Highlight(title: "Close and Song Selector", detail: "On iPad, Close sits at the far left with a gap before the Song Selector button.", icon: "music.note.list")
        ], details: []),
        AppUpdate(id: 60, title: "Faster live page turns", highlights: [
            Highlight(title: "Quicker clicker sync", detail: "The leader’s iPad and following tablets react as soon as Stați tells them the page changed.", icon: "bolt")
        ], details: []),
        AppUpdate(id: 59, title: "See the live page on iPhone", highlights: [
            Highlight(title: "Live page preview", detail: "Live Clicker shows the current slide or PDF page. Move the arrows with the layout menu and reconnect with the refresh icon.", icon: "rectangle.on.rectangle"),
            Highlight(title: "Lead a song from Browse", detail: "Open a song on iPad and tap Lead song to share it with your worship group without an active service.", icon: "person.wave.2"),
            Highlight(title: "Hide the status bar in Focus", detail: "Use the Focus button at the lower right of the reader. Change the status bar preference in Features.", icon: "arrow.up.left.and.arrow.down.right"),
            Highlight(title: "Clearer iPad controls", detail: "The live service dot is larger and Help has its own Liquid Glass button.", icon: "questionmark")
        ], details: []),
        AppUpdate(id: 58, title: "Use your iPhone as a live clicker", highlights: [
            Highlight(title: "Turn pages from iPhone", detail: "Start leading on iPad, then open Live Clicker from Send on your iPhone. Tap the Live Activity to return after leaving.", icon: "cursorarrow.click")
        ], details: []),
        AppUpdate(id: 57, title: "Keep updates out of services", highlights: [
            Highlight(title: "Pause builds from Send", detail: "Administrators can use the pause icon at the top of Send on iPhone. Resuming clears the manual pause; service protection still applies.", icon: "pause.circle")
        ], details: []),
        AppUpdate(id: 56, title: "Song links and reader help", highlights: [
            Highlight(title: "Link notes from the reader", detail: "Use the link icon at the top of an open song on iPad to choose a shared file.", icon: "link"),
            Highlight(title: "More help where you need it", detail: "Guides cover more reader and library controls. They open near the control or in the middle of the page.", icon: "questionmark.circle"),
            Highlight(title: "Gray when there’s no active service", detail: "The dot in Browse keeps its status color when you change the app accent or return from a song.", icon: "circle.fill")
        ], details: []),
        AppUpdate(id: 55, title: "Live service status colors", highlights: [
            Highlight(title: "See whether a leader is connected", detail: "The dot in Browse shows green when connected, red when waiting for a leader, and gray when there’s no active service.", icon: "circle.fill")
        ], details: []),
        AppUpdate(id: 53, title: "Follow a live worship reader", highlights: [
        Highlight(title: "Lead a live service", detail: "Open a song from the active service or use the live indicator in Browse.", icon: "person.wave.2"),
        Highlight(title: "Follow songs and page turns", detail: "Tablets in your worship group can open the same song and follow the leader’s page turns.", icon: "rectangle.on.rectangle")
    ], details: []),
        AppUpdate(id: 52, title: "Reader colors and controls", highlights: [
        Highlight(title: "Stați blue in previews and guides", detail: "Reader controls, guides and the What’s New button use the app’s accent.", icon: "paintbrush"),
        Highlight(title: "Focus on the song", detail: "Use the button at the lower right. The PDF background follows the app and Text is easier to read.", icon: "arrow.up.left.and.arrow.down.right"),
        Highlight(title: "Confirm Developer Mode", detail: "Stați asks before turning on preview actions.", icon: "hammer")
    ], details: ["Open Browse to see the computer’s song catalog. Group file thumbnails are smaller. You can copy the app version from Diagnostics."]),
        AppUpdate(id: 51, title: "Wiki guides match Stați", highlights: [
        Highlight(title: "Help that matches the app", detail: "Wiki pop-ups use neutral controls by default and follow your chosen accent when you change the app color.", icon: "book")
    ], details: []),
        AppUpdate(id: 50, title: "Developer Mode and Diagnostics", highlights: [
        Highlight(title: "Try Siri in Stazi Beta", detail: "Enable Developer Mode in Features on iOS or iPadOS 27.3 or later.", icon: "hammer"),
        Highlight(title: "Review recent errors", detail: "Diagnostics keeps 24 hours of errors. Use the copy button at the top to copy the log.", icon: "stethoscope")
    ], details: []),
        AppUpdate(id: 49, title: "Put a song in the running order", highlights: [
        Highlight(title: "Save a song to a service", detail: "Use Siri or the song menu, choose a service, drag the song into place and tap Done.", icon: "text.badge.plus"),
        Highlight(title: "Check Siri AI availability", detail: "Diagnostics explains which device requirements are met.", icon: "stethoscope")
    ], details: []),
        AppUpdate(id: 48, title: "Simpler page controls", highlights: [
        Highlight(title: "Move through songs", detail: "The arrows and page counter share one glass control.", icon: "arrow.left.and.right"),
        Highlight(title: "Set the slide text size", detail: "Tap the slider track or drag the thumb to adjust the size.", icon: "textformat.size"),
        Highlight(title: "See recent songs and files", detail: "Recents has one toolbar action to clear your history.", icon: "clock")
    ], details: ["The beta is identified by its app name and uses a fixed icon and accent."]),
        AppUpdate(id: 47, title: "Stazi Beta", highlights: [], details: ["The development app uses a fixed icon and accent. Recents shows your history without a search bar."]),
        AppUpdate(id: 46, title: "Simpler settings and support", highlights: [
        Highlight(title: "Find Siri in Features", detail: "Open Features in Stați for Siri and reading controls. Apple Settings keeps the beta preference and app information.", icon: "gearshape"),
        Highlight(title: "Start fresh in Recents", detail: "Clear your iPad’s history while keeping your songs and files.", icon: "trash"),
        Highlight(title: "Review diagnostics", detail: "See recent errors, copy a report, or open a draft on GitHub.", icon: "stethoscope")
    ], details: ["Switch worship groups inside Groups.", "PDF Layout has its own controls.", "The account header shows your photo and name."]),
        AppUpdate(id: 45, title: "Clearer controls on iPad", highlights: [
        Highlight(title: "Find the right control", detail: "Help opens beside the control you need, with arrows to move through the guide.", icon: "questionmark.circle"),
        Highlight(title: "Adjust reading size smoothly", detail: "Features puts six song controls in two columns. The slide text slider moves continuously.", icon: "textformat.size"),
        Highlight(title: "Keep services and groups in place", detail: "Open groups and services inside their own tabs. Service leadership and refresh now have toolbar icons.", icon: "calendar")
    ], details: ["On iPad, the gear opens Apple Settings from Features.", "The book icon in a guide opens its full wiki page.", "Switching tabs clears the temporary group or service detail.", "The current update and its build number are listed in What’s New."]),
        AppUpdate(id: 43, title: "Simpler Features and Siri search", highlights: [], details: ["Features now has its own page in Apple Settings on iPad.", "Clicker is an on/off switch.", "Enable Siri AI Song Search to open matching songs on a supported device."]),
        AppUpdate(id: 42, title: "Worship settings and guides", highlights: [], details: ["Worship preferences can be changed inside Stați or in Apple Settings on iPad.", "Added guides for Worship settings and the song reader."]),
        AppUpdate(id: 40, title: "A cleaner song library", highlights: [], details: ["Removed Hymnary from iPhone and iPad.", "The Send queue is available on iPhone."]),
        AppUpdate(id: 34, title: "Quicker song and computer controls", highlights: [
        Highlight(title: "Switch worship groups", detail: "When you have more than one group, use the people icon on the left of Groups.", icon: "person.2"),
        Highlight(title: "Select and send lyrics", detail: "On iPhone, double-tap lyrics to select a passage. The correction keyboard has Romanian accent keys.", icon: "text.cursor"),
        Highlight(title: "See which computer is online", detail: "Tap the computer name under Send to switch or add a computer.", icon: "desktopcomputer")
    ], details: ["The music-list icon opens Song Selector on iPad.", "After sending a song, you can keep a copy for today. The computer’s saved-file receipt keeps the copy available long-term."]),
        AppUpdate(id: 27, title: "QR invitations", highlights: [
            Highlight(title: "Invite with a scan", detail: "Show a joining QR on your computer or iPhone. New members scan it to create an account, then wait for approval.", icon: "qrcode")
        ], details: ["Administrator invitations show a QR and expiry, without a separate six-digit code.", "New-computer pairing links now work in Add computer.", "Six-digit codes still connect to computers already set up.", "Pairing asks for confirmation and stops if your signed-in account changes."]),
        AppUpdate(id: 26, title: "Connect new computers", highlights: [
        Highlight(title: "Pair from your phone", detail: "Scan a new computer’s pairing QR in Stați, then confirm to register it with your account.", icon: "qrcode.viewfinder")
    ], details: ["New-computer pairing links now work in Add computer.", "Six-digit codes still connect to computers already set up.", "Pairing asks for confirmation and stops if your signed-in account changes."]),
        AppUpdate(id: 24, title: "Corrections and Service", highlights: [
        Highlight(title: "Point out each correction", detail: "Select separate passages on iPhone, then tap any selected lyrics to change that correction.", icon: "text.bubble"),
        Highlight(title: "A place for your service", detail: "Open Service on iPad for the running order. Move between its songs from the reader’s Running order menu.", icon: "list.number")
    ], details: ["Full song lyrics scroll with the comment page, without a second scrolling box.", "Each selected passage keeps its own suggested correction.", "Service stays separate from Browse and remembers the song you opened.", "Page controls keep turning pages within the current song.", "Service details remain read-only on iPad."]),
        AppUpdate(id: 23, title: "Updates on your iPad", highlights: [
        Highlight(title: "See what’s new on iPad", detail: "New app builds show their highlights automatically. You can turn this off in Reading & Features.", icon: "sparkles"),
        Highlight(title: "Worship settings together", detail: "Find your default group, shared groups and team members in Account → Worship.", icon: "person.2")
    ], details: ["App icon previews no longer clip while swiping.", "Song actions follow accessibility text sizing together.", "The iPad update setting does not disable iPhone update pages."]),
        AppUpdate(id: 22, title: "Songs stay together", highlights: [
        Highlight(title: "Keep the final lyrics in view", detail: "Amen stays with the last lyrics, and larger slide text keeps the same lines together.", icon: "music.note.list"),
        Highlight(title: "Connect with your camera", detail: "Scan a computer QR code in Stați, or enter its code below the camera.", icon: "qrcode.viewfinder")
    ], details: ["Computer code controls use native Liquid Glass.", "Slide backgrounds return to dark after viewing a PDF.", "Original lyrics and shared exports remain unchanged."]),
        AppUpdate(id: 21, title: "Invites and your colors", highlights: [
        Highlight(title: "Invite from your phone", detail: "Administrators can show a joining QR code and code, even with the computer closed.", icon: "qrcode"),
        Highlight(title: "Your icon, your color", detail: "Choose from five icons in Account. Stați’s accent follows your applied choice.", icon: "app.badge"),
        Highlight(title: "Clearer song reading", detail: "Song PDFs fill a white screen, with matching song controls on iPhone.", icon: "doc.text")
    ], details: ["Find App icon below Account on iPhone Profile, or in Reading & Features on iPad.", "Scan computer QR codes in the app.", "Administrators can see when their joining code changes.", "Unlink managed shared notes without deleting the group file.", "Fixed an accent-color rendering crash.", "Administrators can open an invite beside a computer in Computers. New members still need approval.", "PDF pages remain fully visible, without dark areas around the paper.", "The iPhone song reader balances Comment, Share and Notes, with a larger Share symbol."]),
        AppUpdate(id: 19, title: "Songs and reading", highlights: [
        Highlight(title: "Songs without the wait", detail: "Browse saved songs right away while offline PDFs save in the background.", icon: "arrow.down.doc"),
        Highlight(title: "More room for the lyrics", detail: "Song actions sit together at the bottom, leaving the title clear above.", icon: "music.note.list"),
        Highlight(title: "Your Stați icon", detail: "Choose from six looks for your Home Screen.", icon: "app.badge")
    ], details: ["Choose Blue, White, Gold, Green, Greyscale or Red in Account → App icon.", "Larger song batches reduce library requests.", "The iPad task panel resizes smoothly, with its actions in the top toolbar.", "The Stați name returns to the iPad sidebar, with your account below.", "iPhone stays in portrait; iPad supports portrait and landscape."]),
        AppUpdate(id: 18, title: "Songs, ready offline", highlights: [], details: ["Loaded songs stay available offline, with PDFs in Files → Stați → Songs.", "Authors appear beside tasks, with names inside their details.", "Saved changes refresh across devices.", "Comment on songs with text, images and selected lyrics.", "Commenters and Pastors cannot use the iPad app for now.", "iPhone stays in portrait."]),
        AppUpdate(id: 15, title: "Songs and groups, simplified", highlights: [], details: ["Named worship groups with selected members.", "Song notes and Share in the top bar.", "Task changes refresh while you work.", "Slides, PDF or text and an alphabetical song browser on iPad."]),
        AppUpdate(id: 14, title: "Songs, page by page", highlights: [], details: ["Songs and linked notes in one reader.", "Glass page controls for songs and file galleries.", "The new blue Stați icon."]),
        AppUpdate(id: 13, title: "A clearer iPad workspace", highlights: [], details: ["One file viewer with Apple Markup.", "Vertical tasks with updated changes.", "Automatic library loading and a default computer setting."]),
        AppUpdate(id: 12, title: "Files and Markup", highlights: [], details: ["Apple Markup for original images and PDFs.", "Recents, Groups, Browse and Tasks on iPad.", "Task images, two per row."]),
        AppUpdate(id: 9, title: "Clearer tasks", highlights: [], details: ["Inline task images.", "Swipe left to delete, right to move.", "Compact details and comments, with image removal separate from opening."]),
        AppUpdate(id: 8, title: "Your song, with your notes", highlights: [], details: ["Link shared group files to songs.", "Open linked notes from a service song.", "Unlinking preserves the shared original."]),
        AppUpdate(id: 7, title: "A simpler iPhone app", highlights: [], details: ["A smaller Profile header.", "Privacy and What’s New inside the app.", "Keep browsing after cancelling search.", "A simpler send list and group file form.", "Clearer selected tab icons."])
    ]
}
