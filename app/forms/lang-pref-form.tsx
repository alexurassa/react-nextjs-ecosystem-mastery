import * as z from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldDescription,
  FieldContent,
  FieldError,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useLanguagePrefStore } from "./lang-pref-store";

const formSchema = z.object({
  language: z
    .string()
    .min(1, "Please select language")
    .refine((val) => val !== "auto", {
      error: "Please select language, the auto option is disabled for now",
    }),
});

const spokenLanguages = [
  { label: "English", value: "en" },
  { label: "Spanish", value: "es" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Italian", value: "it" },
  { label: "Chinese", value: "zh" },
  { label: "Japanese", value: "ja" },
];

const LanguagePreferenceForm: React.FC = () => {
  const formId = "lang-pref-form";

  // state variables and fns
  const { setLanguage } = useLanguagePrefStore();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { language: "" },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    // Do something with the data
    setLanguage(data.language);
    toast(
      `Language set to ${
        spokenLanguages.find((lang) => lang.value === data.language)?.label
      }`
    );
  };

  return (
    <Card className="w-full sm:max-w-lg">
      <CardHeader>
        <CardTitle>Language Preference</CardTitle>
        <CardDescription>
          Select your preferred spoken language.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form id={formId} onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="language"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  orientation={"responsive"}
                  data-invalid={fieldState.invalid}
                >
                  <FieldContent>
                    <FieldLabel htmlFor={field.name}>
                      Spoken Language
                    </FieldLabel>
                    <FieldDescription>
                      Select your preferred spoken language.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </FieldContent>

                  <Select
                    name={field.name}
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <SelectTrigger
                      id={field.name}
                      aria-invalid={fieldState.invalid}
                      className="min-w-[120px]"
                    >
                      <SelectValue placeholder="English" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="auto">Auto</SelectItem>
                      {spokenLanguages.map((language) => (
                        <SelectItem key={language.value} value={language.value}>
                          {language.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter>
        <Field orientation={"horizontal"}>
          <Button
            variant={"outline"}
            type="button"
            onClick={() => form.reset()}
          >
            Reset
          </Button>
          <Button type="submit" form={formId}>
            Save
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
};

export default LanguagePreferenceForm;
