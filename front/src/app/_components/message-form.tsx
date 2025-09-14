"use client";

import { RefObject } from "react";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  message: string;
};

export interface MessageFormProps {
  socketRef: RefObject<WebSocket | null>;
}

export const MessageForm = ({ socketRef }: MessageFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    socketRef.current?.send(data.message);
  };

  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={() => {
        handleSubmit(onSubmit);
      }}
    >
      <label className="flex items-center gap-2">
        <p>メッセージ: </p>
        <input
          type="text"
          className="rounded-md border p-1"
          required={true}
          {...register("message")}
        />
      </label>
      <button
        type="submit"
        className="rounded-md border bg-pink-50 text-gray-900"
        disabled={!!errors.message}
      >
        Send
      </button>
    </form>
  );
};
