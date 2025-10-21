import * as z from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

const tasks = [
  {
    id: "push",
    label: "Push notifications",
  },
  {
    id: "email",
    label: "Email notifications",
  },
];

const formSchema = z.object({
  responses: z.boolean(),
  tasks: z
    .array(z.string())
    .min(1, "Please select at least one notification type")
    .refine(
      (value: string[]) =>
        value.every((task) => tasks.filter((t) => t.id === task)) // must exist in tasks choices
    ),
});

const NotificationSettingsForm: React.FC = () => {
  const formId = "notification-settings-form";
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      responses: true,
      tasks: [],
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    // Do something with the data
    console.log("notifications settings", data);
  };

  return (
    <Card className="w-full sm:max-w-lg">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Manage your notification preferences.</CardDescription>
      </CardHeader>

      <CardContent>
        <form id={formId} onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            {/* responses */}
            <Controller
              name="responses"
              control={form.control}
              render={({ field, fieldState }) => (
                <FieldSet data-invalid={fieldState.invalid}>
                  <FieldLegend variant="label">Responses</FieldLegend>
                  <FieldDescription>
                    Get notified for requests that take time, like research or
                    image generation.
                  </FieldDescription>

                  <FieldGroup data-slot="checkbox-group">
                    <Field orientation={"horizontal"}>
                      <Checkbox
                        id={`${formId}-${field.name}`}
                        aria-invalid={fieldState.invalid}
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />

                      <FieldLabel htmlFor={`${formId}-${field.name}`}>
                        Push notifications
                      </FieldLabel>
                    </Field>
                  </FieldGroup>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldSet>
              )}
            />

            <FieldSeparator />

            {/* tasks */}
            <Controller
              name="tasks"
              control={form.control}
              render={({ field, fieldState }) => (
                <FieldSet data-invalid={fieldState.invalid}>
                  <FieldLegend variant="label">Tasks</FieldLegend>
                  <FieldDescription>
                    Get notified when tasks you&apos;ve created have updates.
                  </FieldDescription>

                  <FieldGroup data-slot="checkbox-group">
                    {tasks.map((task) => (
                      <Field
                        key={task.id}
                        data-invalid={fieldState.invalid}
                        orientation={"horizontal"}
                      >
                        <Checkbox
                          name={field.name}
                          id={`${formId}-task-${task.id}`}
                          aria-invalid={fieldState.invalid}
                          checked={field.value.includes(task.id)}
                          onCheckedChange={(checked) => {
                            const newValue = checked
                              ? [...field.value, task.id]
                              : field.value.filter(
                                  (taskId) => taskId !== task.id
                                );

                            field.onChange(newValue);
                          }}
                        />

                        <FieldLabel htmlFor={`${formId}-task-${task.id}`}>
                          {task.label}
                        </FieldLabel>
                      </Field>
                    ))}
                  </FieldGroup>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldSet>
              )}
            />
          </FieldGroup>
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

export default NotificationSettingsForm;
