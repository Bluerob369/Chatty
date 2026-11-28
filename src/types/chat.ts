export interface Conversation {
  id: string
  username: string
  initials: string
  avatar: string
  online: boolean
}

export interface ChatMessage {
  id: string
  senderId: string
  senderName: string
  text: string
  sentAt: string
}
