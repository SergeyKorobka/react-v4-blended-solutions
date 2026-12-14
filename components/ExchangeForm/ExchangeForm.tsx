"use client";

import { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ExchangeInfo as ExchangeInfoType } from "@/types/currency";
import {
  exchangeFormSchema,
  type ExchangeFormValues,
} from "@/schemas/exchange";
import { exchangeAction } from "@/actions/currency";
import { ExchangeInfo } from "@/components/ExchangeInfo/ExchangeInfo";
import { Heading } from "@/components/Heading/Heading";
import { Loader } from "@/components/Loader/Loader";
import styles from "./ExchangeForm.module.css";

export function ExchangeForm() {
  const [exchangeInfo, setExchangeInfo] = useState<ExchangeInfoType | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(exchangeFormSchema),
    mode: "onTouched",
    defaultValues: { query: "" },
  });

  const handleFormSubmit = async (values: ExchangeFormValues) => {
    setExchangeInfo(null);

    const result = await exchangeAction(values);

    if (result.error) {
      setError("root", { message: result.error });
      return;
    }

    if (result.data) {
      setExchangeInfo(result.data);
    }
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit(handleFormSubmit)}>
        <input
          className={styles.input}
          placeholder="15 USD in UAH"
          aria-label="Request in the format 15 USD in UAH"
          aria-invalid={!!errors.query}
          autoComplete="off"
          {...register("query")}
        />
        <button
          className={styles.button}
          type="submit"
          aria-label="Convert"
          disabled={isSubmitting}
        >
          <ArrowLeftRight size={24} aria-hidden />
        </button>
        {errors.query && (
          <p className={styles.fieldError}>{errors.query.message}</p>
        )}
      </form>

      {!exchangeInfo && !errors.root && (
        <Heading info title="What currencies do you want to exchange?🙂" />
      )}
      {exchangeInfo && <ExchangeInfo {...exchangeInfo} />}
      {errors.root?.message && <Heading error title={errors.root.message} />}
      {isSubmitting && <Loader />}
    </div>
  );
}
