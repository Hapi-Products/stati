import SwiftUI
import UniformTypeIdentifiers

struct FileProvidersView: View {
    @Environment(AppStore.self) private var store
    @Environment(\.dynamicTypeSize) private var typeSize

    var body: some View {
        @Bindable var store = store
        ScrollView {
            LazyVGrid(columns: [GridItem(.adaptive(minimum: typeSize.isAccessibilitySize ? 150 : 110, maximum: 150), spacing: 16)],
                      alignment: .leading, spacing: 20) {
                NavigationLink { GoogleDriveProviderView() } label: {
                    provider("Google Drive", symbol: "externaldrive")
                }
                NavigationLink { NativeFilesProviderView() } label: {
                    provider("Native Files", symbol: "folder.fill")
                }
            }
            .buttonStyle(.plain)
            .padding(20)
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
                NavigationLink { GoogleDriveProviderView() } label: {
                    Label("Add Google Account", systemImage: "plus")
                }
                .labelStyle(.iconOnly)
            }
        }
    }

    private func provider(_ name: String, symbol: String) -> some View {
        VStack(spacing: 8) {
            Image(systemName: symbol)
                .font(.system(size: 32, weight: .medium))
                .foregroundStyle(.tint)
                .frame(maxWidth: .infinity)
                .frame(height: 142)
                .glassEffect(.regular.interactive(), in: .rect(cornerRadius: 20))
                .accessibilityHidden(true)
            HStack(spacing: 6) {
                Text(name).font(.subheadline)
                Image(systemName: "chevron.right").font(.caption.weight(.semibold)).foregroundStyle(.tint)
            }
        }
        .foregroundStyle(.primary)
        .accessibilityElement(children: .combine)
    }
}

private struct NativeFilesProviderView: View {
    @State private var choosingFile = false
    @State private var previewURL: URL?
    @State private var scopedURL: URL?
    @State private var message = ""

    var body: some View {
        Form {
            Section {
                Button("Browse Files", systemImage: "folder") { choosingFile = true }
            } footer: {
                Text("Browse this device, iCloud Drive, or file providers enabled in Apple’s Files app. To send a file for a service, use Upload song file in Song Requests.")
            }
            if !message.isEmpty { Section { NoticeView(text: message) } }
        }
        .navigationTitle("Native Files")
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
