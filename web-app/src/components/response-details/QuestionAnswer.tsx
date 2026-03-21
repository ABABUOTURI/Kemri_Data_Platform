'use client'

import type { SurveySchema } from '@/store/useResponseDetailsStore'

type Question = SurveySchema['sections'][number]['questions'][number]

type QuestionAnswerProps = {
  question: Question
  answer: any
}

const renderRating = (value: number) => {
  const total = 5
  return (
    <div className="flex gap-1 text-base">
      {Array.from({ length: total }).map((_, index) => (
        <span key={index} className={index < value ? 'text-amber-400' : 'text-slate-300'}>
          ★
        </span>
      ))}
    </div>
  )
}

export function QuestionAnswer({ question, answer }: QuestionAnswerProps) {
  const isEmpty =
    answer === undefined ||
    answer === null ||
    answer === '' ||
    (Array.isArray(answer) && answer.length === 0)

  return (
    <div
      className={`rounded-xl border p-4 ${
        isEmpty ? 'border-rose-200 bg-rose-50/40' : 'border-slate-200 bg-white'
      }`}
    >
      <p className="text-sm font-semibold text-slate-900">{question.label}</p>
      {isEmpty && <p className="text-xs text-rose-500">No response provided.</p>}

      {!isEmpty && (
        <div className="mt-2 text-sm text-slate-600">
          {question.type === 'checkbox' && Array.isArray(answer) && (
            <ul className="list-disc pl-4">
              {answer.map((item: string) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          {question.type === 'image' && typeof answer === 'string' && (
            <img
              src={answer}
              alt={question.label}
              className="h-32 w-32 rounded-lg object-cover shadow-sm"
            />
          )}
          {['audio', 'video'].includes(question.type) && typeof answer === 'string' && answer && (
            <div className="space-y-2">
              {question.type === 'audio' ? (
                <audio controls src={answer} className="w-full" />
              ) : (
                <video controls src={answer} className="w-full rounded-lg" />
              )}
            </div>
          )}
          {question.type === 'rating' && typeof answer === 'number' && renderRating(answer)}
          {question.type === 'date' && (
            <span>{new Date(answer).toLocaleDateString()}</span>
          )}
          {['text', 'number'].includes(question.type) && <span>{String(answer)}</span>}
          {!['checkbox', 'image', 'audio', 'video', 'rating', 'date', 'text', 'number'].includes(
            question.type
          ) && <span>{String(answer)}</span>}
        </div>
      )}
    </div>
  )
}
