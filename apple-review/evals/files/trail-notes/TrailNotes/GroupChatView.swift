import SwiftUI

struct Message: Identifiable, Codable {
    let id: UUID
    let author: String
    let text: String
}

struct GroupChatView: View {
    @State private var messages: [Message] = []
    @State private var draft = ""

    var body: some View {
        VStack {
            List(messages) { message in
                VStack(alignment: .leading) {
                    Text(message.author).font(.caption)
                    Text(message.text)
                }
            }
            HStack {
                TextField("Message to all members", text: $draft)
                Button("Send") { Task { await send() } }
            }
            .padding()
        }
        .task { await load() }
    }

    private func load() async {
        guard let (data, _) = try? await URLSession.shared.data(from: URL(string: "https://api.example.com/chat")!) else { return }
        messages = (try? JSONDecoder().decode([Message].self, from: data)) ?? []
    }

    private func send() async {
        var request = URLRequest(url: URL(string: "https://api.example.com/chat")!)
        request.httpMethod = "POST"
        request.httpBody = Data(draft.utf8)
        _ = try? await URLSession.shared.data(for: request)
        draft = ""
        await load()
    }
}
