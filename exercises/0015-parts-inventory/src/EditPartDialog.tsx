import type { RefObject } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AISLES, updatePart, type Part, type PartInput } from "./api";

type Props = { ref: RefObject<HTMLDialogElement | null>; part: Part | null };

export function EditPartDialog({ ref, part }: Props) {
  const queryClient = useQueryClient();

  const { register, handleSubmit } = useForm<PartInput>({
    defaultValues: {
      name: part?.name ?? "",
      stock: part?.stock ?? 0,
      aisle: part?.aisle ?? 1,
    },
  });

  const mutation = useMutation({
    mutationFn: (values: PartInput) => updatePart(part!.id, values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["parts"], exact: true }),
  });

  const close = () => ref.current?.close();

  const onSubmit = (values: PartInput) => {
    mutation.mutate(values);
    close();
  };

  return (
    <dialog ref={ref} className="dialog">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2>Edit {part?.sku}</h2>
        <label>
          Name
          <input {...register("name")} />
        </label>
        <label>
          Stock
          <input type="number" {...register("stock")} />
        </label>
        <label>
          Aisle
          <select {...register("aisle")}>
            {AISLES.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </label>
        <div className="actions">
          <button type="button" onClick={close}>
            Cancel
          </button>
          <button type="submit">Save</button>
        </div>
      </form>
    </dialog>
  );
}
