# Moving a Stați library to Ilumin8

These controls are in the local preview. Keep Stați installed until the updated apps have been released and you have checked the library on your devices.

## What changes

Removing Stați from Windows stops its song publisher, file receiver and desktop clocks on that PC. Ilumin8 keeps its own local library. When open, online and paired, it can upload lyrics through the Stați service independently. Keep the Stați account and online service active.

## Transfer and verify

1. Back up the original song folders, media and notes. Unlock Stați as an administrator and choose **Settings → Create Ilumin8 ZIP**. Save a new file outside the installation folder. Keep this session open.
2. Check the result for skipped songs or services. Fix unreadable songs or outdated setlist references and export again if needed. Keep the ZIP private because it contains readable lyrics and schedules.
3. In Ilumin8, select the destination service profile. Choose **File → Import Songs** and open the ZIP. Confirm the counts. Open several songs and a service to check the text, slide order, endings and start time.
4. For additional libraries, choose **File → Convert Song Folder** once per song folder. Ilumin8 reads its subfolders, reports skipped files and asks before importing. Exact duplicates are skipped. Review lyrics read from scans and keep the originals.
5. In **Settings → Stați account**, pair Ilumin8 and check **Automatically upload songs to Stați**. It defaults to on and respects a saved off setting. You can leave **Import from Stați** unselected after moving the library.
6. Check **Last published library**, the sync time and any errors. Select the Ilumin8 library on another device and verify a newly saved song appears. If it does not, keep Stați installed. Confirm the pairing and network, then choose **Sync now**.
7. Once verified and outside service, choose **Uninstall Stați** in the same Windows Stați session. Confirm the check and follow the Windows wizard. The app rechecks the ZIP, administrator access, service status and pending work. A new session requires a fresh export.

## Coverage

- The ZIP contains editable lyrics from the configured Lyrics library (`.pro`, `.pro6`, `.txt`) and compatible unarchived shared setlists. Service times use Phoenix time. The ZIP excludes presentation files, media, notes, credentials and settings. The transfer supports up to 10,000 songs, 1,000 schedules and 32 MiB of uncompressed data.
- Folder conversion also reads simple text-based PowerPoint presentations (`.pptx`), RTF, compatible song JSON, PDF, JPEG and PNG. Complex decks and older binary PowerPoint files need separate review. Select dedicated song folders. Hidden folders and symbolic links are skipped.
- The online library is limited to 10,000 songs and 8 MiB. Songs with website source credits, missing lyrics or over 100,000 characters stay local. Older servers may omit song endings. A failed upload leaves the library in Ilumin8 and retries while the app is running.
