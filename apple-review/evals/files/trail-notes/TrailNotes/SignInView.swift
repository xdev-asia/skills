import SwiftUI

struct SignInView: View {
    @EnvironmentObject private var session: Session
    @State private var email = ""
    @State private var password = ""
    @State private var failed = false

    var body: some View {
        Form {
            TextField("Email", text: $email)
                .textContentType(.username)
            SecureField("Password", text: $password)
                .textContentType(.password)
            Button("Sign in") {
                Task {
                    do { try await session.signIn(email: email, password: password) }
                    catch { failed = true }
                }
            }
        }
        .alert("Could not sign in. Check your email and password.", isPresented: $failed) {}
    }
}
