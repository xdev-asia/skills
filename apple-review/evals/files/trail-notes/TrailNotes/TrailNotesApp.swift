import SwiftUI

@main
struct TrailNotesApp: App {
    @StateObject private var session = Session()

    var body: some Scene {
        WindowGroup {
            if session.token == nil {
                SignInView()
            } else {
                RootTabView()
            }
        }
        .environmentObject(session)
    }
}

final class Session: ObservableObject {
    @Published var token: String?

    func signIn(email: String, password: String) async throws {
        var request = URLRequest(url: URL(string: "https://api.example.com/sign-in")!)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONEncoder().encode(["email": email, "password": password])
        let (data, _) = try await URLSession.shared.data(for: request)
        let reply = try JSONDecoder().decode([String: String].self, from: data)
        await MainActor.run { token = reply["token"] }
    }
}
