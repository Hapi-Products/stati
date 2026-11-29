import SwiftUI
import UniformTypeIdentifiers

enum FileProvider: String, CaseIterable, Identifiable {
    case drive = "Google Drive"
    case dropbox = "Dropbox"
    case files = "Native Files"
    case scanner = "TurboScan"

    var id: Self { self }

    var symbol: String {
        switch self {
        case .drive: "externaldrive.fill"
        case .dropbox: "shippingbox.fill"
        case .files: "folder.fill"
        case .scanner: "scanner.fill"
        }
    }

    var asset: String {
        switch self {
        case .drive: "ProviderGoogleDrive"
        case .dropbox: "ProviderDropbox"
        case .files: "ProviderNativeFiles"
        case .scanner: "ProviderTurboScan"
        }
    }

    var sourceDescription: LocalizedStringKey {
        switch self {
        case .drive: "Manage the folder and accounts for this presentation computer."
        case .dropbox: "Enable Dropbox as a location in Apple’s Files app, then choose a file."
        case .files: "Browse this device, iCloud Drive, and locations enabled in Files."
        case .scanner: "Export your scan to Files, then choose the exported document."
        }
    }

    @ViewBuilder var destination: some View {
        switch self {
        case .drive: GoogleDriveProviderView()
        case .dropbox, .files, .scanner: NativeFilesProviderView(provider: self)
        }
    }
}

struct FileProviderArtwork: View {
    let provider: FileProvider
    var large = false

    var body: some View {
        let size: CGFloat = large ? 84 : 60
        Image(provider.asset)
            .resizable()
            .scaledToFit()
            .frame(width: size, height: size)
            .frame(maxWidth: .infinity)
            .frame(height: 142)
            .glassEffect(large ? .regular : .regular.interactive(), in: .rect(cornerRadius: 22))
            .accessibilityHidden(true)
    }
}

struct FileProvidersView: View {
    @Environment(AppStore.self) private var store
    @Environment(\.dynamicTypeSize) private var typeSize
    @State private var destination: FileProvider?

    var body: some View {
        @Bindable var store = store
        ScrollView {
            LazyVGrid(columns: [GridItem(.adaptive(minimum: typeSize.isAccessibilitySize ? 150 : 99, maximum: 150), spacing: 16)],
                      alignment: .leading, spacing: 20) {
                ForEach(FileProvider.allCases) { provider in
                    Button { destination = provider } label: { tile(provider) }
                }
            }
            .buttonStyle(.plain)
            .padding(16)
            .frame(maxWidth: 760, alignment: .leading)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .background(Color(uiColor: .systemGroupedBackground))
        .navigationTitle("File Providers")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .principal) {
                ComputerNavigationTitle(title: "File Providers", selection: $store.selectedComputer)
            }
            ToolbarItem(placement: .topBarTrailing) {
                Menu {
                    Section("File Providers") {
                        ForEach(FileProvider.allCases) { provider in
                            Button(provider.rawValue, systemImage: provider.symbol) { destination = provider }
                        }
                    }
                } label: {
                    Label("Choose a file provider", systemImage: "plus").labelStyle(.iconOnly)
                }
            }
        }
        .navigationDestination(item: $destination) { provider in provider.destination }
    }

    private func tile(_ provider: FileProvider) -> some View {
        VStack(spacing: 8) {
            FileProviderArtwork(provider: provider)
            HStack(spacing: 4) {
                Text(provider.rawValue).font(.footnote.weight(.medium))
                    .multilineTextAlignment(.center)
                Image(systemName: "chevron.right").font(.caption.weight(.semibold)).foregroundStyle(.tint)
                    .accessibilityHidden(true)
            }
        }
        .foregroundStyle(.primary)
        .accessibilityElement(children: .combine)
    }
}

private struct NativeFilesProviderView: View {
    let provider: FileProvider
    @State private var choosingFile = false
    @State private var previewURL: URL?
    @State private var scopedURL: URL?
    @State private var message = ""

    var body: some View {
        Form {
            Section {
                FileProviderArtwork(provider: provider, large: true)
                    .listRowInsets(EdgeInsets())
                    .listRowBackground(Color.clear)
            }
            Section {
                Button("Browse Files", systemImage: "folder") { choosingFile = true }
            } footer: {
                Text(provider.sourceDescription)
            }
            if !message.isEmpty { Section { NoticeView(text: message) } }
        }
        .navigationTitle(provider.rawValue)
        .navigationBarTitleDisplayMode(.inline)
        .fileImporter(isPresented: $choosingFile, allowedContentTypes: [.data]) { result in
            switch result {
            case .success(let url):
                closeFile()
                if url.startAccessingSecurityScopedResource() { scopedURL = url }
                previewURL = url
                message = ""
            case .failure(let error): message = error.localizedDescription
            }
        }
        .sheet(isPresented: Binding(get: { previewURL != nil }, set: { if !$0 { closeFile() } }), onDismiss: closeFile) {
            NavigationStack {
                if let previewURL {
                    FileDocumentCanvas(url: previewURL)
                        .navigationTitle(previewURL.lastPathComponent)
                        .navigationBarTitleDisplayMode(.inline)
                        .toolbar {
                            ToolbarItem(placement: .cancellationAction) {
                                Button("Close", systemImage: "xmark") { closeFile() }.labelStyle(.iconOnly)
                            }
                        }
                }
            }
        }
        .onDisappear { if previewURL == nil { closeFile() } }
    }

    private func closeFile() {
        previewURL = nil
        scopedURL?.stopAccessingSecurityScopedResource()
        scopedURL = nil
    }
}
