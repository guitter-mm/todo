import { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState('')

  const submit = () => {
    onAdd(value)
    setValue('')
  }

  return (
    <div className="input-row">
      <input
        className="todo-input"
        type="text"
        placeholder="新しいタスクを入力..."
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && submit()}
        autoFocus
      />
      <button className="add-btn" onClick={submit} aria-label="追加">
        +
      </button>
    </div>
  )
}
