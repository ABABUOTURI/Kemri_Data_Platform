'use client'

import { useMemo, useState } from 'react'
import { RefreshCcw, Download, Table2, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SchemaPanel } from '@/components/data-analyst/explorer/SchemaPanel'
import { DataFilters } from '@/components/data-analyst/explorer/DataFilters'
import { DataTableView } from '@/components/data-analyst/explorer/DataTableView'
import { ChartPreview } from '@/components/data-analyst/explorer/ChartPreview'
import { ResponseDetailsModal } from '@/components/data-analyst/explorer/ResponseDetailsModal'

type ResponseRow = {
  id: string
  respondentName: string
  age: number
  gender: string
  department: string
  surveyName: string
  submissionDate: string
  location: string
  status: string
  q1: string
  q2: string
  q3: string
}

const surveys = ['Influenza Sentinel', 'Malaria Household', 'HIV Clinic Follow-up']
const departments = ['Influenza', 'Malaria', 'HIV', 'TB']
const locations = ['Nairobi', 'Kisumu', 'Nakuru', 'Eldoret']

const generateResponses = (): ResponseRow[] =>
  Array.from({ length: 40 }).map((_, index) => {
    const survey = surveys[index % surveys.length]
    const department = departments[index % departments.length]
    const location = locations[index % locations.length]
    return {
      id: `resp-${index + 1}`,
      respondentName: `Respondent ${index + 1}`,
      age: 18 + (index % 40),
      gender: index % 2 === 0 ? 'Female' : 'Male',
      department,
      surveyName: survey,
      submissionDate: `2026-03-${(index % 28) + 1}`.padStart(10, '0'),
      location,
      status: index % 3 === 0 ? 'Completed' : index % 3 === 1 ? 'Pending' : 'Draft',
      q1: 'Yes',
      q2: 'No',
      q3: 'N/A',
    }
  })

const fieldDefinitions = [
  { id: 'respondentName', label: 'Respondent Name' },
  { id: 'age', label: 'Age' },
  { id: 'gender', label: 'Gender' },
  { id: 'department', label: 'Department' },
  { id: 'surveyName', label: 'Survey Name' },
  { id: 'submissionDate', label: 'Submission Date' },
  { id: 'location', label: 'Location' },
  { id: 'status', label: 'Status' },
]

export default function DataExplorerPage() {
  const [responses] = useState<ResponseRow[]>(generateResponses())
  const [search, setSearch] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [surveyFilter, setSurveyFilter] = useState('All Surveys')
  const [departmentFilter, setDepartmentFilter] = useState('All Departments')
  const [locationFilter, setLocationFilter] = useState('All Locations')
  const [view, setView] = useState<'table' | 'chart'>('table')
  const [selectedFields, setSelectedFields] = useState(
    fieldDefinitions.map((field) => ({ ...field, checked: true }))
  )
  const [schemaSearch, setSchemaSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [selectedRow, setSelectedRow] = useState<ResponseRow | null>(null)
  const [savedViews, setSavedViews] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)

  const filtered = useMemo(() => {
    let data = responses
    if (surveyFilter !== 'All Surveys') data = data.filter((row) => row.surveyName === surveyFilter)
    if (departmentFilter !== 'All Departments') data = data.filter((row) => row.department === departmentFilter)
    if (locationFilter !== 'All Locations') data = data.filter((row) => row.location === locationFilter)
    if (fromDate) data = data.filter((row) => row.submissionDate >= fromDate)
    if (toDate) data = data.filter((row) => row.submissionDate <= toDate)
    if (search.trim()) {
      const query = search.trim().toLowerCase()
      data = data.filter((row) =>
        Object.values(row).some((value) => String(value).toLowerCase().includes(query))
      )
    }
    if (sortKey) {
      data = [...data].sort((a, b) => {
        const aVal = a[sortKey as keyof ResponseRow]
        const bVal = b[sortKey as keyof ResponseRow]
        if (aVal === bVal) return 0
        if (sortDirection === 'asc') return aVal > bVal ? 1 : -1
        return aVal < bVal ? 1 : -1
      })
    }
    return data
  }, [responses, surveyFilter, departmentFilter, locationFilter, fromDate, toDate, search, sortKey, sortDirection])

  const visibleColumns = selectedFields.filter((field) => field.checked)
  const total = filtered.length
  const visibleRows = filtered.slice((page - 1) * pageSize, page * pageSize)

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDirection('asc')
    }
  }

  const handleExport = (format: string) => {
    const payload = filtered.map((row) => {
      const obj: Record<string, any> = {}
      visibleColumns.forEach((col) => {
        obj[col.id] = row[col.id as keyof ResponseRow]
      })
      return obj
    })
    let content = ''
    let mime = 'application/json'
    if (format === 'csv' || format === 'xlsx') {
      const headers = Object.keys(payload[0] ?? {})
      const rows = payload.map((row) => headers.map((key) => String(row[key] ?? '')).join(','))
      content = [headers.join(','), ...rows].join('\n')
      mime = 'text/csv'
    } else {
      content = JSON.stringify(payload, null, 2)
    }
    const blob = new Blob([content], { type: mime })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `data-explorer.${format}`
    link.click()
    setExportOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Data Explorer</h1>
          <p className="text-sm text-slate-500">
            Explore, filter, and analyze survey responses across departments
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setLoading(true)
              setTimeout(() => setLoading(false), 600)
            }}
            className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-primary/40 hover:bg-primary/10"
            aria-label="Refresh"
          >
            <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <div className="relative">
            <Button
              variant="outline"
              className="gap-2"
              onClick={() => setExportOpen((prev) => !prev)}
            >
              <Download className="h-4 w-4" />
              Export
            </Button>
            {exportOpen && (
              <div className="absolute right-0 mt-2 w-40 rounded-xl border border-slate-200 bg-white p-2 text-sm shadow-lg">
                <button
                  className="w-full rounded-lg px-3 py-2 text-left hover:bg-slate-50"
                  onClick={() => handleExport('csv')}
                >
                  CSV
                </button>
                <button
                  className="w-full rounded-lg px-3 py-2 text-left hover:bg-slate-50"
                  onClick={() => handleExport('xlsx')}
                >
                  Excel
                </button>
                <button
                  className="w-full rounded-lg px-3 py-2 text-left hover:bg-slate-50"
                  onClick={() => handleExport('json')}
                >
                  JSON
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <DataFilters
          search={search}
          fromDate={fromDate}
          toDate={toDate}
          survey={surveyFilter}
          department={departmentFilter}
          location={locationFilter}
          onSearchChange={(value) => {
            setSearch(value)
            setPage(1)
          }}
          onFromDateChange={(value) => setFromDate(value)}
          onToDateChange={(value) => setToDate(value)}
          onSurveyChange={(value) => setSurveyFilter(value)}
          onDepartmentChange={(value) => setDepartmentFilter(value)}
          onLocationChange={(value) => setLocationFilter(value)}
        />
        <div className="flex items-center gap-2">
          <Button
            variant={view === 'table' ? 'default' : 'outline'}
            className="gap-2"
            onClick={() => setView('table')}
          >
            <Table2 className="h-4 w-4" />
            Table View
          </Button>
          <Button
            variant={view === 'chart' ? 'default' : 'outline'}
            className="gap-2"
            onClick={() => setView('chart')}
          >
            <BarChart3 className="h-4 w-4" />
            Chart Preview
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setSavedViews((prev) => [
                ...prev,
                { search, fromDate, toDate, surveyFilter, departmentFilter, locationFilter, selectedFields },
              ])
            }}
          >
            Save View
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[25%_75%]">
        <SchemaPanel
          search={schemaSearch}
          fields={selectedFields}
          onSearchChange={setSchemaSearch}
          onToggle={(fieldId) =>
            setSelectedFields((prev) =>
              prev.map((field) =>
                field.id === fieldId ? { ...field, checked: !field.checked } : field
              )
            )
          }
        />
        <div className="space-y-4">
          {loading && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
              Loading data...
            </div>
          )}
          {view === 'table' ? (
            <DataTableView
              data={visibleRows}
              columns={visibleColumns}
              page={page}
              pageSize={pageSize}
              total={total}
              sortKey={sortKey}
              sortDirection={sortDirection}
              onSort={handleSort}
              onHideColumn={(key) =>
                setSelectedFields((prev) =>
                  prev.map((field) => (field.id === key ? { ...field, checked: false } : field))
                )
              }
              onRowClick={(row) => setSelectedRow(row as ResponseRow)}
              onPrevPage={() => setPage((prev) => Math.max(1, prev - 1))}
              onNextPage={() => setPage((prev) => (prev * pageSize < total ? prev + 1 : prev))}
              onPageSizeChange={(value) => {
                setPageSize(value)
                setPage(1)
              }}
            />
          ) : (
            <ChartPreview />
          )}
        </div>
      </div>

      <ResponseDetailsModal
        open={Boolean(selectedRow)}
        onClose={() => setSelectedRow(null)}
        response={selectedRow}
      />
    </div>
  )
}
