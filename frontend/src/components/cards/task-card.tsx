import { RiArrowUpDoubleLine } from "@remixicon/react";

export function TaskCard () {
  return (
    <div className="w-full bg-neutral-content-primary p-3 rounded-[12px]">
      <div className="flex gap-2 items-start">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <h3 className="text-white">Insta Post</h3>
            <p className="text-xs text-neutral-text-secondary">this is the description for the instagram post</p>
          </div>

          <div className="flex gap-2 items-center">
            <span className="text-xs text-neutral-text-secondary">2hr</span>
            <span className="text-xs text-neutral-text-secondary">Tuesday</span>
          </div>
        </div>

        <span className="bg-error-500 flex items-center justify-center p-1 rounded-[6px]">
          <RiArrowUpDoubleLine size={16} />
        </span>
      </div>
    </div>
  )
}