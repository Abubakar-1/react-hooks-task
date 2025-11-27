import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { taskSchema } from "../src/schemas/taskSchema";

function TaskForm({ onAddTask }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "Medium",
    },
  });

  const onSubmit = (data) => {
    const newTask = {
      id: Date.now(),
      title: data.title,
      description: data.description,
      priority: data.priority,
      done: false,
    };

    onAddTask(newTask);
    reset();
  };

  return (
    <form className="task-form" onSubmit={handleSubmit(onSubmit)}>
      <input
        className="input"
        type="text"
        placeholder="Task title"
        {...register("title")}
      />
      {errors.title && <p className="error">{errors.title.message}</p>}

      <textarea
        className="textarea"
        placeholder="Description (optional)"
        {...register("description")}
      />

      <select className="select" {...register("priority")}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button className="btn primary" type="submit">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
