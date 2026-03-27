'use client'

import { useMemo, useState } from 'react'
import { RefreshCcw, Save, Undo2, Redo2, Check, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CleaningToolbox, type CleaningAction } from '@/components/data-analyst/cleaning/CleaningToolbox'
import { DatasetTable } from '@/components/data-analyst/cleaning/DatasetTable'
import { DataProfiling } from '@/components/data-analyst/cleaning/DataProfiling'
import { CleaningSteps } from '@/components/data-analyst/cleaning/CleaningSteps'

type DatasetRow = {
  id: string
  respondent_name: string
  age: number | null
  gender: string
  location: string
  score: number | null
  submitted_at: string
}

const datasets = ['Influenza Sentinel', 'Malaria Household', 'HIV Clinic Follow-up']

const generateDataset = (): DatasetRow[] =>
  Array.from({ length: 40 }).map((_, index) => ({
    id: `row-${index + 1}`,
    respondent_name: index % 7 === 0 ? '' : `Respondent ${index + 1}`,
    age: index % 9 === 0 ? null : 18 + (index % 60),
    gender: index % 2 === 0 ? 'Female' : 'Male',
    location: ['Nairobi', 'Kisumu', 'Nakuru', 'Eldoret'][index % 4],
    score: index % 8 === 0 ? 120 : index % 5 === 0 ? null : 40 + (index % 30),
    submitted_at: `2026-03-${String((index % 28) + 1).padStart(2, '0')}`,
  }))

type CleaningStep = {
  id: string
  name: string
  column: string
  timestamp: string
}

export default function DataCleaningPage() {
  const [datasetName, setDatasetName] = useState(datasets[0])
  const [data, setData] = useState<DatasetRow[]>(generateDataset())
  const [history, setHistory] = useState<DatasetRow[][]>([])
  const [future, setFuture] = useState<DatasetRow[][]>([])
  const [pendingAction, setPendingAction] = useState<CleaningAction | null>(null)
  const [steps, setSteps] = useState<CleaningStep[]>([])
  const [page, setPage] = useState(1)
  const pageSize = 10
  const [loading, setLoading] = useState(false)

  const columns = ['respondent_name', 'age', 'gender', 'location', 'score', 'submitted_at']

  const missingCount = useMemo(
    () => data.filter((row) => columns.some((col) => row[col as keyof DatasetRow] === null || row[col as keyof DatasetRow] === '')).length,
    [data]
  )

  const duplicateCount = useMemo(() => {
    const names = data.map((row) => row.respondent_name)
    const unique = new Set(names)
    return names.length - unique.size
  }, [data])

  const outlierCount = useMemo(
    () => data.filter((row) => (row.score ?? 0) > 100).length,
    [data]
  )

  const visibleRows = data.slice((page - 1) * pageSize, page * pageSize)

  const profiles = useMemo(
    () =>
      columns.map((col) => {
        const values = data.map((row) => row[col as keyof DatasetRow]).filter((val) => val !== null && val !== '')
        const numericValues = values.filter((val) => typeof val === 'number') as number[]
        const unique = new Set(values.map((val) => String(val))).size
        return {
          name: col,
          type: numericValues.length > 0 ? 'number' : 'string',
          missing: `${Math.round(((data.length - values.length) / data.length) * 100)}%`,
          unique,
          min: numericValues.length ? Math.min(...numericValues) : undefined,
          max: numericValues.length ? Math.max(...numericValues) : undefined,
        }
      }),
    [data]
  )

  const handleApplyAction = (action: CleaningAction) => {
    setPendingAction(action)
  }

  const applyPendingAction = () => {
    if (!pendingAction) return
    setHistory((prev) => [...prev, data])
    setFuture([])

    let next = [...data]
    let columnLabel = 'all'

    switch (pendingAction.type) {
      case 'fill_missing':
        columnLabel = pendingAction.column
        next = next.map((row) => {
          const value = row[pendingAction.column as keyof DatasetRow]
          if (value === null || value === '') {
            return { ...row, [pendingAction.column]: pendingAction.method === 'custom' ? 'Filled' : 0 }
          }
          return row
        })
        break
      case 'drop_missing_rows':
        next = next.filter((row) =>
          columns.every((col) => row[col as keyof DatasetRow] !== null && row[col as keyof DatasetRow] !== '')
        )
        break
      case 'drop_missing_columns':
        break
      case 'remove_duplicates':
        if (pendingAction.column === 'all') {
          const seen = new Set<string>()
          next = next.filter((row) => {
            const key = `${row.respondent_name}-${row.age}-${row.location}`
            if (seen.has(key)) return false
            seen.add(key)
            return true
          })
        } else {
          const seen = new Set<string>()
          next = next.filter((row) => {
            const key = String(row[pendingAction.column as keyof DatasetRow] ?? '')
            if (seen.has(key)) return false
            seen.add(key)
            return true
          })
        }
        columnLabel = pendingAction.column
        break
      case 'cap_outliers':
        next = next.map((row) => {
          if ((row.score ?? 0) > 100) return { ...row, score: 100 }
          return row
        })
        break
      case 'string_clean':
        columnLabel = pendingAction.column
        next = next.map((row) => {
          const value = row[pendingAction.column as keyof DatasetRow]
          if (typeof value !== 'string') return row
          if (pendingAction.method === 'trim') return { ...row, [pendingAction.column]: value.trim() }
          if (pendingAction.method === 'lowercase') return { ...row, [pendingAction.column]: value.toLowerCase() }
          if (pendingAction.method === 'uppercase') return { ...row, [pendingAction.column]: value.toUpperCase() }
          return { ...row, [pendingAction.column]: value.replace(/[^a-zA-Z0-9 ]/g, '') }
        })
        break
      case 'find_replace':
        columnLabel = pendingAction.column
        next = next.map((row) => {
          const value = row[pendingAction.column as keyof DatasetRow]
          if (typeof value !== 'string') return row
          return { ...row, [pendingAction.column]: value.replaceAll(pendingAction.find, pendingAction.replace) }
        })
        break
      case 'rename_column':
        columnLabel = pendingAction.column
        break
      case 'delete_column':
        columnLabel = pendingAction.column
        break
      case 'filter_rows':
        columnLabel = pendingAction.column
        next = next.filter((row) => String(row[pendingAction.column as keyof DatasetRow] ?? '').includes(pendingAction.value))
        break
      default:
        break
    }

    setData(next)
    setSteps((prev) => [
      {
        id: crypto.randomUUID(),
        name: pendingAction.type.replace(/_/g, ' '),
        column: columnLabel,
        timestamp: new Date().toLocaleString(),
      },
      ...prev,
    ])
    setPendingAction(null)
  }

  const handleUndo = () => {
    if (history.length === 0) return
    const prev = history[history.length - 1]
    setFuture((f) => [data, ...f])
    setHistory((h) => h.slice(0, -1))
    setData(prev)
  }

  const handleRedo = () => {
    if (future.length === 0) return
    const next = future[0]
    setHistory((h) => [...h, data])
    setFuture((f) => f.slice(1))
    setData(next)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Data Cleaning</h1>
          <p className="text-sm text-slate-500">Clean and prepare datasets for analysis</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => {
            setLoading(true)
            setTimeout(() => setLoading(false), 600)
          }}>
            <RefreshCcw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button>
            <Save className="mr-2 h-4 w-4" />
            Save Dataset
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none"
            value={datasetName}
            onChange={(event) => setDatasetName(event.target.value)}
          >
            {datasets.map((dataset) => (
              <option key={dataset}>{dataset}</option>
            ))}
          </select>
          <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500">
            Total rows: <span className="font-semibold text-slate-700">{data.length}</span>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500">
            Total columns: <span className="font-semibold text-slate-700">{columns.length}</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={applyPendingAction}>
            <Check className="mr-2 h-4 w-4" />
            Apply Changes
          </Button>
          <Button variant="outline" onClick={handleUndo} disabled={history.length === 0}>
            <Undo2 className="mr-2 h-4 w-4" />
            Undo
          </Button>
          <Button variant="outline" onClick={handleRedo} disabled={future.length === 0}>
            <Redo2 className="mr-2 h-4 w-4" />
            Redo
          </Button>
          <Button variant="outline" onClick={() => {
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
            const link = document.createElement('a')
            link.href = URL.createObjectURL(blob)
            link.download = 'cleaned-dataset.json'
            link.click()
          }}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[25%_50%_25%]">
        <CleaningToolbox
          columns={columns}
          suggestions={{ missing: missingCount, duplicates: duplicateCount, outliers: outlierCount }}
          onAction={handleApplyAction}
        />

        <div className="space-y-3">
          {pendingAction && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
              Preview: {pendingAction.type.replace(/_/g, ' ')} on{' '}
              {'column' in pendingAction ? pendingAction.column : 'dataset'}
            </div>
          )}
          <DatasetTable
            data={visibleRows}
            columns={columns}
            page={page}
            pageSize={pageSize}
            total={data.length}
            onCellChange={(rowIndex, column, value) => {
              const index = (page - 1) * pageSize + rowIndex
              setData((prev) =>
                prev.map((row, idx) => (idx === index ? { ...row, [column]: value } : row))
              )
            }}
            isMissing={(row, column) => row[column as keyof DatasetRow] === null || row[column as keyof DatasetRow] === ''}
            isOutlier={(row, column) => column === 'score' && (row.score ?? 0) > 100}
            onPrevPage={() => setPage((prev) => Math.max(1, prev - 1))}
            onNextPage={() => setPage((prev) => (prev * pageSize < data.length ? prev + 1 : prev))}
          />
        </div>

        <div className="space-y-4">
          <DataProfiling profiles={profiles} />
          <CleaningSteps steps={steps} />
        </div>
      </div>
    </div>
  )
}
