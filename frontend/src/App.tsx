import { RiAddFill, RiArchiveStackFill } from "@remixicon/react"

import { Button } from "./components/ui/button"

function App() {
  return (
    <div className="w-full bg-black">
      <div className="max-w-[320px] h-svh bg-[var(--neutral-surface-main)] rounded-[12px] p-6 mx-auto">
        <div className="h-full flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="text-[28px] font-semibold text-white">Sat, 12 Oct</div>
            <Button size="icon-sm" className="text-[var(--neutral-text-secondary)]">
              <RiAddFill size={24} />
            </Button>
          </div>
          <div className="h-full flex flex-col items-center justify-center gap-4">
            <RiArchiveStackFill className="text-[var(--neutral-text-secondary)]" size={64} />
            <p className="text-center font-medium text-[var(--neutral-text-secondary)]">There are no tackleable, create impossble task once more</p>
            <Button className="w-full text-white">
              <RiAddFill size={24} /> 
              <span>Add task</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
