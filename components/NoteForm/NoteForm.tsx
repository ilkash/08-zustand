"use client";

import css from "./NoteForm.module.css";
import { useId } from "react";
// import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { createNote } from "@/lib/api";
import { useRouter } from "next/navigation";
import { NewNote } from "@/types/note";
import { useNoteDraftStore } from "@/lib/stores/noteStore";

// interface NoteFormProps {
//   onClose: () => void;
// }
// interface FormValues {
//   title: string;
//   content: string;
//   tag: "Todo" | "Work" | "Personal" | "Meeting" | "Shopping";
// }

// const initialValues: FormValues = {
//   title: "",
//   content: "",
//   tag: "Todo",
// };
// onSubmit={() => {}}
// const NoteFormSchema = Yup.object().shape({
//   title: Yup.string()
//     .min(3, "title must be at least 3 characters")
//     .max(50, "title is too long")
//     .required("title is required!"),
//   content: Yup.string().max(500, "Content is too long"),
//   tag: Yup.string()
//     .oneOf(["Todo", "Work", "Personal", "Meeting", "Shopping"])
//     .required("tag is required!"),
// });
export default function NoteForm() {
  const router = useRouter();
  const { draft, setDraft, clearDraft } = useNoteDraftStore();
  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    // 4. Коли користувач змінює будь-яке поле форми — оновлюємо стан
    setDraft({
      ...draft,
      [event.target.name]: event.target.value,
    });
  };

  const { mutate } = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      clearDraft();
      router.push("/notes/filter/All");
    },
    onError: (mutationError: unknown) => {
      console.log("Failed to create note:", mutationError);
    },
  });
  const handleSubmit = (formData: FormData) => {
    const values = Object.fromEntries(formData) as NewNote;
    mutate(values);
  };
  const handleCancel = () => router.push("/notes/filter/All");
  const fieldId = useId();
  // const handleSubmit = (
  //   values: FormValues,
  //   actions: FormikHelpers<FormValues>
  // ) => {
  //   mutate(values, {
  //     onSuccess: () => {
  //       actions.resetForm();
  //     },
  //   });
  // };

  return (
    // <
    //   initialValues={initialValues}
    //   onSubmit={handleSubmit}
    //   validationSchema={NoteFormSchema}
    // >
    <form action={handleSubmit} className={css.form}>
      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-title`}>Title</label>
        <input
          id={`${fieldId}-title`}
          type="text"
          name="title"
          className={css.input}
          defaultValue={draft?.title}
          onChange={handleChange}
        />
        {/* <ErrorMessage name="title" className={css.error} component="span" /> */}
      </div>

      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-content`}>Content</label>
        <textarea
          id={`${fieldId}-content`}
          name="content"
          rows={8}
          className={css.textarea}
          defaultValue={draft?.content}
          onChange={handleChange}
        />
        {/* <ErrorMessage name="content" className={css.error} component="span" /> */}
      </div>

      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-tag`}>Tag</label>
        <select
          id={`${fieldId}-tag`}
          name="tag"
          className={css.select}
          defaultValue={draft?.tag}
          onChange={handleChange}
        >
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
        </select>
        {/* <ErrorMessage name="tag" className={css.error} component="span" /> */}
      </div>

      <div className={css.actions}>
        {/* <button type="button" className={css.cancelButton} onClick={onClose}>
            Cancel
          </button> */}
        <button
          type="submit"
          className={css.submitButton}
          // disabled=false
        >
          Create note
        </button>
        <button
          type="button"
          className={css.submitButton}
          onClick={handleCancel}
          // disabled=false
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
