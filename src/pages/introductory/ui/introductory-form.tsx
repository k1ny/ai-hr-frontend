import { Button } from "@/shared/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/shared/ui/input-otp";
import { Textarea } from "@/shared/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";

const defaultFormValues = {
  code: "",
  resume: "",
  vacancy: "",
};

export const IntroductoryForm = () => {
  const form = useForm({ defaultValues: defaultFormValues });
  const navigate = useNavigate();
  return (
    <Form {...form}>
      <form
        className="flex flex-col min-w-5xl gap-12"
        onSubmit={form.handleSubmit((data) => {
          console.log(data);
          navigate({
            to: "/conversation",
            state: { data },
          });
        })}
      >
        <FormField
          control={form.control}
          name="code"
          rules={{ required: "Код обязателен" }}
          render={({ field }) => (
            <FormItem className="flex flex-col items-center">
              <FormLabel>Код сессии</FormLabel>
              <FormControl>
                <InputOTP maxLength={6} {...field}>
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                  </InputOTPGroup>
                  <InputOTPSeparator />
                  <InputOTPGroup>
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </FormControl>
              <FormDescription>
                Впишите код сессии, выданный вам при отклике на вакансию
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="resume"
          rules={{ required: "Информация о резюме обязательна" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Резюме</FormLabel>
              <FormControl>
                <Textarea {...field} className="min-h-[120px] max-h-[220px]" />
              </FormControl>
              <FormDescription>Укажите информацию о резюме</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="vacancy"
          rules={{ required: "Информация о вакансии обязательна" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Вакансия</FormLabel>
              <FormControl>
                <Textarea {...field} className="min-h-[120px] max-h-[220px]" />
              </FormControl>
              <FormDescription>Укажите информацию о вакансии</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button>Начать собеседование</Button>
      </form>
    </Form>
  );
};
