import SwiftUI
import UIKit

struct ComputerNavigationTitle: View {
    @Environment(AppStore.self) private var store
    let title: String
    @Binding var selection: String
    var receivers: [APIRecord] = []
    var statusKnown: Bool?
    var addComputer: (() -> Void)?

    private var selected: APIRecord? { store.computers.first { $0.id == selection } }
    private var computerName: String { selected?.name ?? "Choose a computer" }

    var body: some View {
        VStack(spacing: 1) {
            Text(title).font(.headline).foregroundStyle(.primary).accessibilityAddTraits(.isHeader)
            if !store.computers.isEmpty || addComputer != nil { computerMenu }
        }
        .frame(minHeight: 44)
    }

    private var computerMenu: some View {
        Menu {
            if !store.computers.isEmpty {
                Picker("Computer", selection: $selection) {
                    ForEach(store.computers) { computer in
                        if statusKnown != nil {
                            Label {
                                Text(computer.name + " · " + status(computer.id).title)
                            } icon: {
                                statusIcon(computer.id)
                            }
                            .tag(computer.id)
                        } else {
                            Text(computer.name).tag(computer.id)
                        }
                    }
                }
                .pickerStyle(.inline)
            }
            if let addComputer {
                if !store.computers.isEmpty { Divider() }
                Button("Add Computer", systemImage: "qrcode.viewfinder", action: addComputer)
            }
        } label: {
            HStack(spacing: 5) {
                if let selected, statusKnown != nil {
                    Circle()
                        .fill(Color(uiColor: status(selected.id).color))
                        .frame(width: 6, height: 6)
                        .accessibilityHidden(true)
                }
                Text(computerName)
                    .lineLimit(1)
                    .minimumScaleFactor(0.8)
                Image(systemName: "chevron.down").font(.caption2.weight(.semibold))
            }
            .font(.caption)
            .frame(minHeight: 22)
            .contentShape(.rect)
        }
        .buttonStyle(.plain)
        .tint(Color(uiColor: .secondaryLabel))
        .accessibilityLabel(computerAccessibilityLabel)
        .accessibilityHint(addComputer == nil ? "Switch presentation computers" : "Switch computers or scan a QR code to add one")
    }

    private var computerAccessibilityLabel: String {
        guard let selected, statusKnown != nil else { return computerName }
        return "\(selected.name), \(status(selected.id).title)"
    }

    private func statusIcon(_ id: String) -> Image {
        let symbol = UIImage(systemName: "circle.fill", withConfiguration: UIImage.SymbolConfiguration(pointSize: 9))
        guard let image = symbol?.withTintColor(status(id).color, renderingMode: .alwaysOriginal) else {
            return Image(systemName: "circle.fill")
        }
        return Image(uiImage: image).renderingMode(.original)
    }

    private func status(_ id: String) -> (title: String, color: UIColor) {
        guard statusKnown == true else { return ("Status unavailable", .secondaryLabel) }
        return receivers.contains { $0.id == id && $0["online"].flag }
            ? ("Online", .systemGreen)
            : ("Offline", .systemRed)
    }
}
