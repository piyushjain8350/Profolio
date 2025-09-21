"use client"

import { useState, useRef } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Lock } from 'lucide-react'

interface ContactFormProps {
  onTypingChange?: (isTyping: boolean) => void;
  onContactGifEvent?: (eventType: string, value?: string) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onTypingChange, onContactGifEvent }) => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<{ message: string; type: 'success' | 'error' | null } | null>(null)
  const typingTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleTyping = (isCurrentlyTyping: boolean) => {
    if (onTypingChange) {
      onTypingChange(isCurrentlyTyping);
    }
  };

  function emitTyping() {
    if (onContactGifEvent) onContactGifEvent('typing');
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      if (onContactGifEvent) onContactGifEvent('idle');
    }, 1000); // 1 second idle
  }

  function handleFocus() {
    if (onContactGifEvent) onContactGifEvent('focus');
  }

  function handleBlur() {
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    if (onContactGifEvent) onContactGifEvent('blur');
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setStatus(null)

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus({ message: data.message, type: "success" })
        setName("")
        setEmail("")
        setMessage("")
      } else {
        setStatus({ message: data.message || "Failed to send message. Please try again later.", type: "error" })
        console.error("Email sending error:", data.error)
      }
    } catch (error: any) {
      console.error("Error submitting form:", error)
      setStatus({ message: error.message || "Failed to send message. Please try again later.", type: "error" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Input
          id="name"
          type="text"
          placeholder="Your Name" 
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            emitTyping();
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required
          className="bg-gray-800 border-green-700 text-green-300 placeholder-gray-500 focus:ring-green-500 focus:border-green-500"
        />
      </div>
      <div>
        <Input
          id="email"
          type="email"
          placeholder="Your Email" 
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            emitTyping();
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required
          className="bg-gray-800 border-green-700 text-green-300 placeholder-gray-500 focus:ring-green-500 focus:border-green-500"
        />
      </div>
      <div>
        <Textarea
          id="message"
          placeholder="Your Encrypted Message" 
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            emitTyping();
          }}
          onFocus={handleFocus}
          onBlur={handleBlur}
          rows={5}
          required
          className="bg-gray-800 border-green-700 text-green-300 placeholder-gray-500 focus:ring-green-500 focus:border-green-500"
        />
      </div>
      {status && (
        <div
          className={`p-3 rounded-md text-sm text-center font-mono ${
            status.type === "success"
              ? "bg-green-800/30 text-green-300 border border-green-600"
              : "bg-red-800/30 text-red-300 border border-red-600"
          }`}
        >
          {status.message}
        </div>
      )}
      <Button
        type="submit"
        className="w-full bg-green-600 hover:bg-green-700 text-black font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-neon-green hover:shadow-neon-cyan"
        disabled={isLoading}
      >
        {isLoading ? (
          "Sending..."
        ) : (
          <>
            <Lock className="mr-2 h-5 w-5" /> Send Encrypted Message
          </>
        )}
      </Button>
    </form>
  )
} 