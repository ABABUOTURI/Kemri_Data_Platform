'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'

type BroadcastDialogProps = {
  open: boolean
  onClose: () => void
  onSend: (message: string) => void
  department: string
}

export function BroadcastDialog({ open, onClose, onSend, department }: BroadcastDialogProps) {
  const [message, setMessage] = useState('')

  const handleSend = () => {
    if (!message.trim()) return
    onSend(message)
    setMessage('')
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Broadcast Notification"
      description={`Send a message to all field staff in ${department}.`}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSend}>Send</Button>
        </>
      }
    >
      <label className="space-y-2 text-sm text-slate-600">
        Message
        <textarea
          className="min-h-[120px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Type your broadcast message..."
        />
      </label>
    </Modal>
  )
}
