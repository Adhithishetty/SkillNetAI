import { useState, useEffect, useRef } from "react"
import { useParams } from "react-router-dom"
import Button from "../components/ui/Button.jsx"

export default function Chat() {
  const { id } = useParams()

  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")
  const [username, setUsername] = useState("")

  const socketRef = useRef(null)
  const messagesEndRef = useRef(null)

  // 🔥 Fetch logged-in username
  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return

    fetch("http://localhost:8000/me", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (!res.ok) throw new Error("User fetch failed")
        return res.json()
      })
      .then(data => setUsername(data.username))
      .catch(err => console.error(err))
  }, [])

  // 🔥 Connect WebSocket + Load History
  useEffect(() => {
    if (!id || !username) return

    const token = localStorage.getItem("token")

    // ✅ LOAD OLD MESSAGES FIRST
    fetch(`http://localhost:8000/projects/${id}/messages`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setMessages(
          data.map(msg => ({
            id: msg.id,
            sender: msg.sender,
            text: msg.message
          }))
        )
      })
      .catch(err => console.error("History load error:", err))

    // ✅ CREATE WEBSOCKET
    const ws = new WebSocket(`ws://localhost:8000/ws/chat/${id}`)

    ws.onopen = () => {
     console.log("✅ WebSocket connected")
    }

    ws.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data)

        setMessages(prev => [
          ...prev,
          {
            id: Date.now(),
            sender: parsed.sender,
            text: parsed.message
          }
        ])
      } catch (err) {
        console.error("Parse error:", err)
      }
    }

    ws.onerror = (err) => {
      console.error("WebSocket error:", err)
    }

    ws.onclose = () => {
      console.log("WebSocket closed")
    }

    socketRef.current = ws

    return () => {
      ws.close()
    }

  }, [id, username])

  // ✅ Send message safely
  const sendMessage = () => {
    if (!input.trim()) return

    if (!socketRef.current) {
      console.log("❌ No socket")
      return
    }

    if (socketRef.current.readyState !== WebSocket.OPEN) {
      console.log("❌ Socket not open:", socketRef.current.readyState)
      return
    }

    const payload = {
      sender: username,
      message: input
    }

    console.log("📤 Sending:", payload)

    socketRef.current.send(JSON.stringify(payload))
    setInput("")
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage()
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div>
      <h2 className="font-display text-[26px] font-extrabold mb-4 text-text-primary">
        Project Chat
      </h2>

      <div className="bg-white/40 backdrop-blur-xl rounded-lg border border-white/30 shadow flex flex-col"
        
        style={{ height: "calc(100vh - 200px)", minHeight: "500px" }}
      >

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3 bg-transparent">
          {messages.map(msg => {
            const isMine = msg.sender === username

            return (
              <div
                key={msg.id}
                className={`max-w-[70%] ${isMine ? "self-end" : "self-start"}`}
              >
                <div
                  className={`px-3.5 py-2.5 text-sm rounded-[14px] ${
                    isMine
                      ? "bg-gradient text-white rounded-br-[4px]"
                      : "bg-white/50 backdrop-blur-md border border-white/30 shadow-sm rounded-bl-[4px]"
                  }`}
                >
                  {!isMine && (
                    <div className="text-[11px] font-semibold mb-1 text-primary">
                      {msg.sender}
                    </div>
                  )}
                  {msg.text}
                </div>
              </div>
            )
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex items-end gap-2.5 p-3.5 border-t border-white/30 bg-white/40 backdrop-blur-md">
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault()
              sendMessage()
             }
         }}
  className="flex-1 px-3.5 py-2.5 border border-border rounded-sm text-sm outline-none focus:border-primary"
/>
          <Button variant="primary" onClick={sendMessage}>
            Send →
          </Button>
        </div>

      </div>
    </div>
  )
}