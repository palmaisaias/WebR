import { useMemo, useState } from 'react'
import { ConceptScaffold } from '../components/layout/ConceptScaffold'
import { Panel } from '../components/ui/Panel'
import { SceneShell } from '../components/visuals/SceneShell'
import { RowSumScene } from '../scenes/RowSumScene'
import { rowSums } from '../utils/math'

const initialRows = [
  [1, 2, 1],
  [2, 1, 3],
  [3, 2, 2],
]

export function RowSumsPage() {
  const [rows, setRows] = useState(initialRows)
  const sums = useMemo(() => rowSums(rows), [rows])

  return (
    <ConceptScaffold
      title="Row Sums"
      eyebrow="Add across"
      summary="A row sum adds the values in one row to produce one total."
      formula={['row sum = value 1 + value 2 + value 3 + ...', 'each row gets its own total']}
      whyItMatters="Row sums help combine multiple pieces of information into one score or one quick summary."
      sections={[
        { title: 'Plain language', body: 'Move across one row and add everything you see.' },
        { title: 'Moving parts', body: 'Edit any cell. The row total updates instantly and the 3D tower grows or shrinks.' },
        { title: 'Used for', body: 'You might use row sums for totals, composite scores, or simple bookkeeping.' },
      ]}
      valueCards={sums.map((sum, index) => ({ label: `Row ${index + 1}`, value: sum.toString(), tone: index % 2 === 0 ? 'cyan' : 'violet' }))}
      controls={
        <div className="space-y-3">
          {rows.map((row, rowIndex) => (
            <div key={`row-${rowIndex}`} className="grid grid-cols-4 gap-2">
              {row.map((value, columnIndex) => (
                <input
                  key={`cell-${rowIndex}-${columnIndex}`}
                  type="number"
                  value={value}
                  min={0}
                  max={5}
                  onChange={(event) => {
                    const nextValue = Number(event.target.value)
                    setRows((current) =>
                      current.map((entry, currentRowIndex) =>
                        currentRowIndex === rowIndex
                          ? entry.map((cell, currentColumnIndex) => (currentColumnIndex === columnIndex ? nextValue : cell))
                          : entry,
                      ),
                    )
                  }}
                  className="rounded-2xl border border-white/10 bg-black/20 px-3 py-3 text-center text-slate-100"
                />
              ))}
              <div className="flex items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-100">
                {sums[rowIndex]}
              </div>
            </div>
          ))}
        </div>
      }
      visual={
        <div className="space-y-4">
          <Panel>
            <p className="text-xs uppercase tracking-[0.26em] text-cyan-200">Interactive visual demo</p>
            <div className="space-y-3">
              {rows.map((row, index) => (
                <div key={`preview-${index}`} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-200">
                  <span className="w-12 text-slate-400">Row {index + 1}</span>
                  <span>{row.join(' + ')}</span>
                  <span className="text-cyan-200">= {sums[index]}</span>
                </div>
              ))}
            </div>
          </Panel>
          <SceneShell>
            <RowSumScene sums={sums} />
          </SceneShell>
        </div>
      }
      guidedSteps={['Change one cell', 'Watch only that row total change', 'Notice how the tower height matches the sum']}
    />
  )
}
