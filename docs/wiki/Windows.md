# Stați for Windows

**Updated on** December 13, 2026 · **Updated by** Codex for Stați

Use Windows for the church presentation computer. This is where you receive submissions, manage the shared library, and use the desktop presentation tools.

## Get started

1. Check [Stați releases](https://github.com/markusciani/stati-releases/releases) for the Windows installer your church uses. The release notes identify preview builds.
2. Open Stați. For a new installation, follow the pairing prompt. If the computer is already paired, choose your profile and complete its sign-in.
3. Use **Queue** to review incoming files. Open a submission before choosing how to save or reject it.
4. In **Prepare Slides**, select the source files and the appropriate destination. Check the generated slides and slide order in the presentation app before service.

## Tasks and Groups

Windows preview 44 adds **Tasks** and **Groups** to the sidebar after you unlock your profile. Tasks shows the board, status and notes. Groups shows worship groups you can access, their members, and the names of files shared with each group.

## Plan a service

Open **Services**, choose a date and time, add songs to the running order, and save. To confirm a change, reopen the service and check the order. Use the archive action to remove a completed service from the active list while keeping its plan available for later reference.

If saving takes a long time, keep your editor open and look for the save status. A new song may need to finish syncing to the station catalog before the service can use it. If an archive fails, refresh the list and check the result before retrying.

## ProPresenter

Use the network API on the same presentation computer as ProPresenter. In Stați’s playlist settings, match the configured port and use the connection check before trusting playlist sync. Open ProPresenter to confirm the expected playlist and its actual order. A verified connection confirms access to the API. Check the real running order separately.

[Connect a computer](https://github.com/Hapi-Products/stati/wiki/Connect-a-Computer) · [Troubleshooting](https://github.com/Hapi-Products/stati/wiki/Troubleshooting)

## Use a synced song library folder

On Windows preview 46, open **Songs** and choose **Choose library folder** with a profile that can edit lyrics. Select the existing **Lyrics** folder or its parent. A folder synced by Google Drive for desktop can be selected when the song files are available on the computer. Supported songs are shared to **Browse** on approved tablets. After changes outside Stați finish syncing to the computer, click **Share library**. Review the new catalog before using it in a service.

[Google Drive for desktop](https://support.google.com/drive/answer/10838124)

## Stați for Windows transition and library ZIP

In the proposed Windows update, Stați reads the public announcement feed while the app is running. Windows notification settings determine whether its toast appears. A signed-in operator with song editing access can choose **Yes, choose folders** when the transition notice opens. You can also open the Stați icon in the Windows notification area and choose **Export ProPresenter library for Ilumin8**.

1. Close ProPresenter after saving your changes. Choose the library folder that contains the `.pro` files.
2. Choose where to save the ZIP. You can use a folder managed by OneDrive or Google Drive. Check sync in the cloud app after Stați saves the ZIP.
3. Open the ZIP from **Import Songs** in a compatible Ilumin8 build. Review the songs and their slide order before use. The ZIP contains the original files from the selected folder and a migration report for slides that require manual review. Media outside the selected folder and ProPresenter arrangements or styling may require separate migration.

The export keeps the original library in place. The announcement and migration are pending release and Windows device testing.

Administrators who publish the Stați website can change the announcement in `public/windows-announcement.json`. Use a new `id` when publishing a new message. Use `notice` for an informational popup or `ilumin8-migration` to offer the ZIP export. This feed is public, so only post information intended for all Windows users. Previously installed builds need the Windows update before they can read the feed.
