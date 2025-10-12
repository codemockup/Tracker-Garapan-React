import { RiAddFill } from "@remixicon/react";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <div className="flex items-center justify-between">
      <div className="text-[28px] font-semibold text-white">Sat, 12 Oct</div>
      <Button size="icon-sm" className="text-neutral-text-secondary">
        <RiAddFill size={24} />
      </Button>
    </div>
  )
}