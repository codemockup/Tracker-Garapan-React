import { RiAddFill, RiArchiveStackFill } from "@remixicon/react"

import { Button } from "./components/ui/button"
import ProgressBar from "./components/progress-bar"
import Header from "./components/header"
import SectionHeader from "./components/section-header"
import { TaskForm } from "./components/forms/task-form"

function App() {
  return (
    <div className="w-full bg-black">
      <div className="max-w-[320px] h-svh bg-neutral-surface-main rounded-[12px] p-6 mx-auto">
        <div className="h-full flex flex-col gap-6">
          <Header />

          <ProgressBar />

          <TaskForm />

          <div className="h-full flex flex-col items-center justify-center gap-4">
            <RiArchiveStackFill className="text-neutral-text-secondary" size={64} />
            <p className="text-center font-medium text-neutral-text-secondary">There are no tackleable, create impossble task once more</p>
            <Button className="w-full text-white">
              <RiAddFill size={24} /> 
              <span>Add task</span>
            </Button>
          </div>

          <div className="flex flex-col gap-4">
            <SectionHeader />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
