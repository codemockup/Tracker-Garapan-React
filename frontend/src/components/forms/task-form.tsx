import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Field, FieldError, FieldGroup } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
// import { toast } from "sonner";

const formSchema = z.object({
  title: z
    .string()
    .min(1, "Task title is required"),
  description: z
    .string()
    .optional()
})

export function TaskForm({
  onCancel,
  onSubmit
}: {
  onCancel: () => void,
  onSubmit: () => void
}) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: ""
    }
  })

  function handleSubmit(data: z.infer<typeof formSchema>) {
    console.log({data})
    onSubmit()
  }

  return (
    <div className="w-full flex flex-col gap-2">
      <form id="form-task" className="flex flex-col gap-3" onSubmit={form.handleSubmit(handleSubmit)}>
        <FieldGroup className="bg-neutral-content-primary py-6 px-3 gap-6 rounded-[12px]">
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input 
                  {...field}
                  id="form-task-title"
                  aria-invalid={fieldState.invalid}
                  placeholder="Type a title.."
                  autoComplete="off"
                  autoFocus
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="description"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <Input 
                  {...field}
                  id="form-task-description"
                  className="text-xs"
                  aria-invalid={fieldState.invalid}
                  placeholder="Add description"
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        
        <div className="w-full flex justify-end gap-2">
          <Button 
            type="button" 
            size="sm" 
            className="text-xs font-normal cursor-pointer" 
            onClick={() => onCancel()}
          >Cancel</Button>
          <Button 
            type="submit" 
            size="sm" 
            className="text-xs font-normal cursor-pointer"
          >Save</Button>
        </div>
      </form>
    </div>
  )
}