'use client'

const QUESTION_TYPES = [
  'text',
  'number',
  'dropdown',
  'checkbox',
  'radio',
  'gps',
  'photo',
  'audio',
  'video',
  'rating',
  'matrix',
] as const

export type QuestionType = (typeof QUESTION_TYPES)[number]

type QuestionTypeSelectorProps = {
  value: QuestionType
  onChange: (value: QuestionType) => void
}

export function QuestionTypeSelector({ value, onChange }: QuestionTypeSelectorProps) {
  return (
    <select
      className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      value={value}
      onChange={(event) => onChange(event.target.value as QuestionType)}
    >
      {QUESTION_TYPES.map((type) => (
        <option key={type} value={type}>
          {type}
        </option>
      ))}
    </select>
  )
}
