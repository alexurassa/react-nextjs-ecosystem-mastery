import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import * as z from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const formSchema = z.object({
  title: z
    .string()
    .min(5, "Bug title should not be less than 5")
    .max(32, "Bug title should not be more than 32"),
  description: z
    .string()
    .min(20, "Description should not be less than 20")
    .max(100, "Description should not be more than 100"),
});

const BugReportingForm: React.FC = () => {
  const formId = "bug-reporting-form";
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const onBugSubmit = (data: z.infer<typeof formSchema>) => {
    // Do something with submitted bug data
    toast("The following information will be submitted", {
      description: (
        <pre className="text-muted-foreground bg-muted w-[320px] overflow-x-auto rounded-lg p-4">
          {JSON.stringify(data, null, 2)}
        </pre>
      ),
      position: "bottom-right",
      style: {
        content: "flex flex-col gap-2",
      },
    });
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Report a Bug</CardTitle>
        <CardDescription>
          Help us improve by reporting problems that you encounter.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onBugSubmit)} id={formId}>
          <FieldGroup>
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className="capitalize">
                    {field.name}
                  </FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    placeholder="Mobile data doesn't switch on"
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* description */}
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name} className="capitalize">
                    {field.name}
                  </FieldLabel>

                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      rows={6}
                      placeholder="My phone can't switch on the mobile data..."
                      aria-invalid={fieldState.invalid}
                      className="resize-y"
                    />
                    <InputGroupAddon align={"block-end"}>
                      <InputGroupText>
                        {field.value.length}/100 characters
                      </InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>

                  <FieldDescription>
                    Good bug report includes the problem itself, steps to
                    regenerate it and what caused the problem
                  </FieldDescription>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter>
        <Field orientation={"responsive"}>
          <Button onClick={() => form.reset()} variant="outline">
            Reset
          </Button>
          <Button type="submit" form={formId}>
            Report
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
};

export default BugReportingForm;
