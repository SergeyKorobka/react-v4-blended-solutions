import { Search } from "lucide-react";
import { toast } from "sonner";
import styles from "./Form.module.css";

type FormProps = {
  onSubmit: (query: string) => void;
};

export function Form({ onSubmit }: FormProps) {
  const handleFormSubmit = (formData: FormData) => {
    const query = (formData.get("search") as string).trim();

    if (query === "") {
      toast.error("Please enter your search query.");
      return;
    }

    onSubmit(query);
  };

  return (
    <form className={styles.form} action={handleFormSubmit}>
      <input
        className={styles.input}
        placeholder="What do you want to write?"
        name="search"
        autoFocus
      />

      <button className={styles.button} type="submit" aria-label="Search">
        <Search size={16} />
      </button>
    </form>
  );
}
