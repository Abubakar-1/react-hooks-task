import * as yup from "yup";

export const taskSchema = yup.object().shape({
  title: yup.string().trim().required("Task title cannot be empty"),
  description: yup.string().optional(),
  priority: yup.string().oneOf(["High", "Medium", "Low"]).required(),
});
