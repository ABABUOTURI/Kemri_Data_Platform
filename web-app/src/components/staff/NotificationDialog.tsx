'use client'

import { useState } from 'react'
import { Modal } from '@/components/ui/modal'
import { Button } from '@/components/ui/button'

type NotificationDialogProps = {
  open: boolean
  onClose: () => void
  onSend: (message: string) => void
  staffName?: string
}

export function NotificationDialog({ open, onClose, onSend, staffName }: NotificationDialogProps) {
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
      title={staffName ? `Notify ${staffName}` : 'Send Notification'}
      description="Send a direct message to the field staff member."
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
          placeholder="Type your message..."
        />
      </label>
    </Modal>
  )
}
