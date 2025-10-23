import { useState } from "react";
import { RiAddFill, RiArchiveStackFill } from "@remixicon/react";

import { Button } from "./components/ui/button";
import ProgressBar from "./components/progress-bar";
import Header from "./components/header";
import SectionHeader from "./components/section-header";
import { TaskForm } from "./components/forms/task-form";
import { TaskCard } from "./components/cards/task-card";

function App() {
  const [tasks, setTasks] = useState<string[]>([])
  const [addingTask, setAddingTask] = useState<boolean>(false)
  const [loadingTask, setLoadingTask] = useState<boolean>(false)

  return (
    <div className="w-full bg-black">
      <div className="max-w-[320px] h-svh bg-neutral-surface-main rounded-[12px] p-6 mx-auto overflow-y-auto">
        <div className="h-full flex flex-col gap-6">
          <Header onAddTask={(val) => setAddingTask(val)} />

          <ProgressBar />

          {loadingTask ? (
            <>loading</>
          ) : (
            <>
              {tasks.length > 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-4">
                  <RiArchiveStackFill className="text-neutral-text-secondary" size={64} />
                  <p className="text-center font-medium text-neutral-text-secondary">There are no tackleable, create impossble task once more</p>
                  <Button className="w-full text-white">
                    <RiAddFill size={24} />
                    <span>Add task</span>
                  </Button>
                </div>
              ) : (
                <div className="w-full h-full flex flex-col gap-3">
                  {addingTask && (
                    <TaskForm 
                      onCancel={() => setAddingTask(false)}
                      onSubmit={() => setAddingTask(false)}
                    />
                  )}

                  <TaskCard />
                  <TaskCard />
                  <TaskCard />
                </div>
              )}
            </>
          )}

          <div className="flex flex-col gap-4">
            <SectionHeader />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
