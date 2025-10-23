import { RiAddFill } from "@remixicon/react";
import { Button } from "./ui/button";

export default function Header({
  onAddTask
}: {
  onAddTask: (val: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="text-[28px] font-semibold text-white">Sat, 12 Oct</div>
      <Button size="icon-sm" className="text-neutral-text-secondary cursor-pointer" onClick={() => onAddTask(true)}>
        <RiAddFill size={24} />
      </Button>
    </div>
  )
}