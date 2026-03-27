'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

type CleaningToolboxProps = {
  columns: string[]
  suggestions: {
    missing: number
    duplicates: number
    outliers: number
  }
  onAction: (action: CleaningAction) => void
}

export type CleaningAction =
  | { type: 'fill_missing'; method: 'mean' | 'median' | 'mode' | 'custom'; column: string }
  | { type: 'drop_missing_rows' }
  | { type: 'drop_missing_columns' }
  | { type: 'remove_duplicates'; column: string | 'all' }
  | { type: 'detect_outliers'; method: 'iqr' | 'zscore' }
  | { type: 'cap_outliers' }
  | { type: 'convert_type'; column: string; target: 'number' | 'date' | 'boolean' }
  | { type: 'string_clean'; column: string; method: 'trim' | 'lowercase' | 'uppercase' | 'remove_special' }
  | { type: 'find_replace'; column: string; find: string; replace: string }
  | { type: 'rename_column'; column: string; newName: string }
  | { type: 'merge_columns'; left: string; right: string; newName: string }
  | { type: 'split_column'; column: string; delimiter: string }
  | { type: 'delete_column'; column: string }
  | { type: 'filter_rows'; column: string; operator: 'equals' | 'contains'; value: string }

export function CleaningToolbox({ columns, suggestions, onAction }: CleaningToolboxProps) {
  const [selectedColumn, setSelectedColumn] = useState(columns[0] ?? '')
  const [customValue, setCustomValue] = useState('N/A')
  const [findValue, setFindValue] = useState('')
  const [replaceValue, setReplaceValue] = useState('')
  const [renameValue, setRenameValue] = useState('')
  const [mergeTarget, setMergeTarget] = useState(columns[1] ?? '')
  const [splitDelimiter, setSplitDelimiter] = useState(',')
  const [filterValue, setFilterValue] = useState('')

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-slate-900">Cleaning Toolbox</p>
      </div>

      <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
        <p>Missing values: {suggestions.missing}</p>
        <p>Duplicates: {suggestions.duplicates}</p>
        <p>Outliers: {suggestions.outliers}</p>
      </div>

      <div className="mt-4 space-y-4 text-xs text-slate-600">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Missing Values
          </p>
          <div className="mt-2 space-y-2">
            <select
              className="h-8 w-full rounded-lg border border-slate-200 bg-white px-2"
              value={selectedColumn}
              onChange={(event) => setSelectedColumn(event.target.value)}
            >
              {columns.map((column) => (
                <option key={column}>{column}</option>
              ))}
            </select>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onAction({ type: 'fill_missing', method: 'mean', column: selectedColumn })}
              >
                Fill Mean
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onAction({ type: 'fill_missing', method: 'median', column: selectedColumn })}
              >
                Fill Median
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onAction({ type: 'fill_missing', method: 'mode', column: selectedColumn })}
              >
                Fill Mode
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <input
                className="h-8 flex-1 rounded-lg border border-slate-200 px-2 text-xs"
                value={customValue}
                onChange={(event) => setCustomValue(event.target.value)}
              />
              <Button
                size="sm"
                onClick={() =>
                  onAction({
                    type: 'fill_missing',
                    method: 'custom',
                    column: selectedColumn,
                  })
                }
              >
                Fill Custom
              </Button>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => onAction({ type: 'drop_missing_rows' })}>
                Drop Rows
              </Button>
              <Button size="sm" variant="outline" onClick={() => onAction({ type: 'drop_missing_columns' })}>
                Drop Columns
              </Button>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Duplicates</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAction({ type: 'remove_duplicates', column: 'all' })}
            >
              Remove Duplicates
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAction({ type: 'remove_duplicates', column: selectedColumn })}
            >
              By Column
            </Button>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Outliers</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => onAction({ type: 'detect_outliers', method: 'iqr' })}>
              Detect (IQR)
            </Button>
            <Button size="sm" variant="outline" onClick={() => onAction({ type: 'detect_outliers', method: 'zscore' })}>
              Detect (Z-score)
            </Button>
            <Button size="sm" variant="outline" onClick={() => onAction({ type: 'cap_outliers' })}>
              Cap Outliers
            </Button>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Data Types</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => onAction({ type: 'convert_type', column: selectedColumn, target: 'number' })}>
              To Number
            </Button>
            <Button size="sm" variant="outline" onClick={() => onAction({ type: 'convert_type', column: selectedColumn, target: 'date' })}>
              To Date
            </Button>
            <Button size="sm" variant="outline" onClick={() => onAction({ type: 'convert_type', column: selectedColumn, target: 'boolean' })}>
              To Boolean
            </Button>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">String Cleaning</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => onAction({ type: 'string_clean', column: selectedColumn, method: 'trim' })}>
              Trim
            </Button>
            <Button size="sm" variant="outline" onClick={() => onAction({ type: 'string_clean', column: selectedColumn, method: 'lowercase' })}>
              Lowercase
            </Button>
            <Button size="sm" variant="outline" onClick={() => onAction({ type: 'string_clean', column: selectedColumn, method: 'uppercase' })}>
              Uppercase
            </Button>
            <Button size="sm" variant="outline" onClick={() => onAction({ type: 'string_clean', column: selectedColumn, method: 'remove_special' })}>
              Remove Special
            </Button>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Find & Replace</p>
          <div className="mt-2 space-y-2">
            <input
              className="h-8 w-full rounded-lg border border-slate-200 px-2 text-xs"
              placeholder="Find"
              value={findValue}
              onChange={(event) => setFindValue(event.target.value)}
            />
            <input
              className="h-8 w-full rounded-lg border border-slate-200 px-2 text-xs"
              placeholder="Replace"
              value={replaceValue}
              onChange={(event) => setReplaceValue(event.target.value)}
            />
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                onAction({
                  type: 'find_replace',
                  column: selectedColumn,
                  find: findValue,
                  replace: replaceValue,
                })
              }
            >
              Replace
            </Button>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Column Operations</p>
          <div className="mt-2 space-y-2">
            <input
              className="h-8 w-full rounded-lg border border-slate-200 px-2 text-xs"
              placeholder="Rename column"
              value={renameValue}
              onChange={(event) => setRenameValue(event.target.value)}
            />
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAction({ type: 'rename_column', column: selectedColumn, newName: renameValue })}
            >
              Rename
            </Button>
            <div className="flex items-center gap-2">
              <select
                className="h-8 flex-1 rounded-lg border border-slate-200 bg-white px-2"
                value={mergeTarget}
                onChange={(event) => setMergeTarget(event.target.value)}
              >
                {columns.map((column) => (
                  <option key={column}>{column}</option>
                ))}
              </select>
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  onAction({
                    type: 'merge_columns',
                    left: selectedColumn,
                    right: mergeTarget,
                    newName: `${selectedColumn}_${mergeTarget}`,
                  })
                }
              >
                Merge
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <input
                className="h-8 flex-1 rounded-lg border border-slate-200 px-2 text-xs"
                placeholder="Split delimiter"
                value={splitDelimiter}
                onChange={(event) => setSplitDelimiter(event.target.value)}
              />
              <Button
                size="sm"
                variant="outline"
                onClick={() => onAction({ type: 'split_column', column: selectedColumn, delimiter: splitDelimiter })}
              >
                Split
              </Button>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAction({ type: 'delete_column', column: selectedColumn })}
            >
              Delete Column
            </Button>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Filters</p>
          <div className="mt-2 space-y-2">
            <input
              className="h-8 w-full rounded-lg border border-slate-200 px-2 text-xs"
              placeholder="Filter value"
              value={filterValue}
              onChange={(event) => setFilterValue(event.target.value)}
            />
            <Button
              size="sm"
              variant="outline"
              onClick={() => onAction({ type: 'filter_rows', column: selectedColumn, operator: 'contains', value: filterValue })}
            >
              Apply Filter
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
