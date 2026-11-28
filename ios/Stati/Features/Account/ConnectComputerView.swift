import SwiftUI
import AVFoundation
import VisionKit
import SafariServices

struct ConnectComputerView: View {
    var clickerOnly = false
    @Environment(AppStore.self) private var store
    @Environment(\.dismiss) private var dismiss
    @Environment(\.scenePhase) private var phase
    @State private var cameraAllowed = false
    @State private var code = ""
    @State private var message = ""
    @State private var busy = false
    @State private var finished = false
    @State private var resultTitle = "Computer request sent"
    @State private var confirmingPair = false
    @State private var pendingPairToken: String?
    @State private var pendingPairOwner: String?
    @State private var pendingPairEpoch: UUID?
    @State private var confirmingClicker = false
    @State private var pendingClicker: Ilumin8ClickerLink?
    @State private var followAlong: Ilumin8FollowSession?
    var body: some View {
        NavigationStack {
            VStack(spacing: 16) {
                if finished { ContentUnavailableView(resultTitle, systemImage: "checkmark.circle", description: Text(message)) }
                else {
                    if cameraAllowed && DataScannerViewController.isSupported && DataScannerViewController.isAvailable {
                        NativeComputerScanner(active: phase == .active && !busy && !confirmingPair && !confirmingClicker && followAlong == nil, detected: receive, failed: { message = $0 }).frame(maxHeight: .infinity).clipShape(.rect(cornerRadius: 16)).accessibilityLabel("Scan a Stați computer or Ilumin8 clicker QR code")
                    } else { ContentUnavailableView("Scan a computer code", systemImage: "qrcode.viewfinder", description: Text(clickerOnly ? "Allow camera access to scan the Ilumin8 code." : cameraAllowed ? "Enter the six-digit code shown on the computer." : "Allow camera access to scan, or enter the computer code below.")) }
                    if AVCaptureDevice.authorizationStatus(for: .video) == .denied {
                        Link("Camera settings", destination: URL(string: UIApplication.openSettingsURLString)!).frame(minHeight: 44)
                    }
                    if !clickerOnly {
                        HStack(spacing: 12) {
                            TextField("Computer code", text: $code).keyboardType(.numberPad).textContentType(.oneTimeCode).monospacedDigit().padding(.horizontal, 16).frame(minHeight: 44).glassEffect(.regular, in: .capsule).onChange(of: code) { code = String(code.filter { $0.isASCII && $0.isNumber }.prefix(6)) }.accessibilityLabel("Six-digit computer code")
                            Button("Connect", systemImage: "checkmark") { receive(code) }.labelStyle(ActionIconLabelStyle()).frame(width: 44, height: 44).buttonStyle(.glass).buttonBorderShape(.circle).disabled(code.count != 6 || busy)
                        }
                        Text("New computers use a pairing QR. Six-digit codes are available after setup.").font(.footnote).foregroundStyle(.secondary)
                    }
                    Text("Scan an Ilumin8 clicker QR to open the presentation remote.").font(.footnote).foregroundStyle(.secondary)
                    if busy { ProgressView("Connecting…") }
                    if !message.isEmpty { NoticeView(text: message) }
                }
            }.padding(20).navigationTitle(clickerOnly ? "Ilumin8 remote" : "Add computer").navigationBarTitleDisplayMode(.inline)
                .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Close scanner", systemImage: "xmark") { dismiss() }.labelStyle(ActionIconLabelStyle()) } }
        }.alert("Pair this new computer?", isPresented: $confirmingPair) {
            Button("Pair computer") {
                guard let token = pendingPairToken, pendingPairOwner == store.me?.id, pendingPairEpoch == store.accountEpoch else { pendingPairToken = nil; return }
                pendingPairToken = nil; connect(.pairing(token))
            }
            Button("Cancel", role: .cancel) { pendingPairToken = nil }
        } message: { Text("Only pair a computer you recognize. It will be registered with your signed-in Stați account.") }
        .alert("Open Ilumin8 clicker?", isPresented: $confirmingClicker, presenting: pendingClicker) { clicker in
            Button("Open in Stați") {
                pendingClicker = nil
                openClicker(clicker)
            }
            Button("Cancel", role: .cancel) {
                pendingClicker = nil
                dismiss()
            }
        } message: { clicker in
            Text("\(clicker.computerAddress)\n\nContinue if you recognize this computer, then approve this phone in Ilumin8.")
            if clicker.stationID != nil { Text("Ilumin8 receives your first name and profile photo.") }
        }
        .sheet(item: $followAlong) { session in
            Ilumin8FollowView(url: session.url)
        }
        .onChange(of: store.accountEpoch) {
            confirmingPair = false
            pendingPairToken = nil
            confirmingClicker = false
            pendingClicker = nil
            followAlong = nil
        }
        .onChange(of: phase) { _, value in if value == .active { cameraAllowed = AVCaptureDevice.authorizationStatus(for: .video) == .authorized } }.task {
            #if DEBUG && targetEnvironment(simulator)
            if NativeReview.route != nil { if NativeReview.route == "computers-pair-confirm" { receive("https://stati.ciani01.org/pair/aBcDef0123_-4567") }; return }
            #endif
            cameraAllowed = AVCaptureDevice.authorizationStatus(for: .video) == .authorized
            if AVCaptureDevice.authorizationStatus(for: .video) == .notDetermined { cameraAllowed = await AVCaptureDevice.requestAccess(for: .video) }
        }
    }
    private func receive(_ value: String) {
        guard !busy, !finished, !confirmingPair, !confirmingClicker else { return }
        let clicker = Ilumin8ClickerLink(value)
        if clickerOnly && clicker?.stationID == nil {
            message = "Scan an Ilumin8 clicker code that uses your Stați account."
            return
        }
        if let clicker {
            message = ""
            pendingClicker = clicker
            confirmingClicker = true
            return
        }
        guard let target = ComputerScanTarget(value) else { message = "Scan a Stați computer or Ilumin8 clicker QR code, or enter the Stați computer’s six-digit code."; return }
        if case .pairing(let token) = target {
            guard let owner = store.me?.id else { message = "Sign in before pairing a computer."; return }
            pendingPairToken = token; pendingPairOwner = owner; pendingPairEpoch = store.accountEpoch; confirmingPair = true; return
        }
        connect(target)
    }
    private func openClicker(_ clicker: Ilumin8ClickerLink) {
        guard let stationID = clicker.stationID else {
            followAlong = Ilumin8FollowSession(url: clicker.url)
            return
        }
        guard let owner = store.me?.id, store.api.signedIn else {
            message = "Sign in to Stați before connecting to Ilumin8."
            return
        }
        let epoch = store.accountEpoch
        busy = true; message = ""
        Task { @MainActor in
            defer { if epoch == store.accountEpoch { busy = false } }
            do {
                let payload: JSONValue = .object(["stationId": .string(stationID), "binding": .string(clicker.binding)])
                let response = try await store.api.request("/ilumin8/participant-ticket", method: "POST", body: payload)
                try Task.checkCancellation()
                guard epoch == store.accountEpoch, owner == store.me?.id else { return }
                guard let url = clicker.url(withTicket: response["ticket"].text) else {
                    throw APIError(status: 409, message: "Stați could not verify this invitation. Scan a new Ilumin8 code.")
                }
                followAlong = Ilumin8FollowSession(url: url)
            } catch is CancellationError { }
            catch { if epoch == store.accountEpoch { message = error.localizedDescription } }
        }
    }
    private func connect(_ target: ComputerScanTarget) {
        busy = true; message = ""
        let owner = store.me?.id, epoch = store.accountEpoch
        Task { @MainActor in
            defer { busy = false }
            do {
                guard owner != nil else { throw APIError(status: 401, message: "Sign in before connecting a computer.") }
                let connection: String
                switch target {
                case .code(let code):
                    let value = try await store.api.request("/access", method: "POST", body: .object(["code": .string(code)]))
                    guard let id = UUID(uuidString: value["deviceId"].text) else { throw APIError(status: 409, message: "The computer could not be verified. Try its current QR code.") }
                    connection = "device:" + id.uuidString.lowercased()
                case .receiver(let token): connection = token
                case .pairing(let token):
                    let receipt = try await store.api.request("/devices/claim", method: "POST", body: .object(["code": .string(token)]))
                    try Task.checkCancellation(); guard owner == store.me?.id, epoch == store.accountEpoch else { return }
                    guard UUID(uuidString: receipt["id"].text) != nil else { throw APIError(status: 409, message: "The pairing was not confirmed. Check the computer before trying again.") }
                    resultTitle = "Computer paired"; message = "Return to the computer and choose your profile."; finished = true; await store.refresh(); return
                }
                try Task.checkCancellation(); guard owner == store.me?.id, epoch == store.accountEpoch, store.api.signedIn else { return }
                let receipt = try await store.api.request("/connections/" + connection, method: "POST")
                try Task.checkCancellation(); guard owner == store.me?.id, epoch == store.accountEpoch else { return }
                let status = receipt["connection"]["status"].text
                guard ["approved", "pending", "denied"].contains(status) else { throw APIError(status: 409, message: "The connection was not confirmed. Try again.") }
                message = status == "approved" ? "You are connected to the computer." : status == "pending" ? "Wait for an administrator or computer operator to approve your access." : "Access was declined. Contact your administrator."
                finished = true; await store.refresh()
            } catch { if owner == store.me?.id, epoch == store.accountEpoch { message = error.localizedDescription } }
        }
    }
}

private struct Ilumin8FollowSession: Identifiable {
    let id = UUID()
    let url: URL
}

private struct Ilumin8FollowView: UIViewControllerRepresentable {
    let url: URL

    func makeUIViewController(context: Context) -> SFSafariViewController {
        let controller = SFSafariViewController(url: url)
        controller.dismissButtonStyle = .close
        return controller
    }

    func updateUIViewController(_ controller: SFSafariViewController, context: Context) {}
}
