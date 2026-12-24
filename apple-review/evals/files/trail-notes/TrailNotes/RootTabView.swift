import SwiftUI

struct RootTabView: View {
    var body: some View {
        TabView {
            TrailListView()
                .tabItem { Label("Trails", systemImage: "figure.hiking") }
            GroupChatView()
                .tabItem { Label("Chat", systemImage: "bubble.left.and.bubble.right") }
            SettingsView()
                .tabItem { Label("Settings", systemImage: "gearshape") }
        }
    }
}

struct Trail: Identifiable {
    let id = UUID()
    var name: String
    var kilometres: Double
}

struct TrailListView: View {
    @State private var trails: [Trail] = []

    var body: some View {
        NavigationStack {
            List(trails) { trail in
                LabeledContent(trail.name, value: "\(trail.kilometres.formatted()) km")
            }
            .navigationTitle("Trails")
            .toolbar {
                Button("Add", systemImage: "plus") {
                    trails.append(Trail(name: "New trail", kilometres: 5))
                }
            }
        }
    }
}

struct SettingsView: View {
    @EnvironmentObject private var session: Session

    var body: some View {
        Form {
            Button("Sign out") { session.token = nil }
        }
    }
}
