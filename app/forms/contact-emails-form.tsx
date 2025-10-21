import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import React from "react";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { XCircleIcon } from "lucide-react";

const emailsFormSchema = z.object({
  emails: z
    .array(
      z.object({
        address: z
          .email({ error: "Please enter a valid email" })
          .nonempty({ error: "An email address is required" }),
      })
    )
    .min(1, "You must enter at least 1 email addressl")
    .max(5, "Only up to 5 emails are allowed."),
});

const ContactEmailsForm: React.FC = () => {
  const formId = "contact-email-form";
  const form = useForm<z.infer<typeof emailsFormSchema>>({
    resolver: zodResolver(emailsFormSchema),
    defaultValues: {
      emails: [{ address: "" }, { address: "" }],
    },
  });

  //   emails array
  const {
    fields: emailsArrayFields,
    append,
    remove,
  } = useFieldArray({
    name: "emails",
    control: form.control,
  });

  const onSubmit = (data: z.infer<typeof emailsFormSchema>) => {
    // Do something with the data
    console.log(data);
  };

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Contact Emails</CardTitle>
        <CardDescription> Manage your contact email addresses</CardDescription>
      </CardHeader>

      <CardContent>
        <form id={formId} onSubmit={form.handleSubmit(onSubmit)}>
          <FieldSet>
            <FieldLegend>Email Addresses</FieldLegend>
            <FieldDescription>
              You can add up to 5 email addresses where we can contact you.
            </FieldDescription>

            <FieldGroup>
              {emailsArrayFields.map((arrayField, indx) => (
                <Controller
                  key={arrayField.id}
                  name={`emails.${indx}.address`}
                  control={form.control}
                  render={({ field: controllerField, fieldState }) => (
                    <Field
                      orientation={"horizontal"}
                      data-invalid={fieldState.invalid}
                    >
                      <FieldContent>
                        <InputGroup>
                          <InputGroupInput
                            {...controllerField}
                            id={`${formId}-emails-${indx}`}
                            aria-invalid={fieldState.invalid}
                            autoComplete="email"
                            placeholder="example.com"
                          />

                          {emailsArrayFields.length > 1 && (
                            <InputGroupAddon align={"inline-end"}>
                              <InputGroupButton
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => remove(indx)}
                                aria-label={`Remove email ${indx + 1}`}
                              >
                                <XCircleIcon />
                              </InputGroupButton>
                            </InputGroupAddon>
                          )}
                        </InputGroup>

                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </FieldContent>
                    </Field>
                  )}
                />
              ))}

              <Button
                type="button"
                variant={"outline"}
                onClick={() => append({ address: "" })}
                size={"sm"}
                disabled={emailsArrayFields.length >= 5}
              >
                Add email address
              </Button>
            </FieldGroup>

            {form.formState.errors.emails?.root && (
              <FieldError errors={form.formState.errors.emails?.root} />
            )}
          </FieldSet>
        </form>
      </CardContent>

      <CardFooter>
        <Field orientation={"horizontal"}>
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Cancel
          </Button>
          <Button type="submit" form={formId}>
            Save
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
};

export default ContactEmailsForm;
