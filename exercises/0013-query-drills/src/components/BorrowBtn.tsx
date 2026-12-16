import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ComponentProps } from "react";
import { borrowBook } from "../api";

type BorrowBtnProps = ComponentProps<"button"> & {
  id: string;
};

export function BorrowBtn({ id, children, ...rest }: BorrowBtnProps) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (id: string) => borrowBook(id),
    onSuccess: async () => {
      return queryClient.invalidateQueries({
        queryKey: ["books"],
      });
    },
  });

  return (
    <button onClick={() => mutate(id)} disabled={isPending} {...rest}>
      {isPending ? "Borrowing…" : "Borrow"}
    </button>
  );
}
