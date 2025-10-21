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
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

const addons = [
  {
    id: "analytics",
    title: "Analytics",
    description: "Advanced analytics and reporting",
  },
  {
    id: "backup",
    title: "Backup",
    description: "Automated daily backups",
  },
  {
    id: "support",
    title: "Priority Support",
    description: "24/7 premium customer support",
  },
] as const;

const plans = [
  {
    id: "basic",
    title: "Basic",
    description: "For individuals and small teams",
  },
  {
    id: "pro",
    title: "Pro",
    description: "For businesses with higher demands",
  },
] as const;

const billingPeriods = [
  { id: "monthly", title: "Monthly" },
  { id: "yearly", title: "Yearly" },
];

const formSchema = z.object({
  plan: z
    .string({ error: "Please select subscription plan" })
    .min(1, "Please select subscription plan")
    .refine(
      (val) => plans.map((plan) => plan.id).includes(val),
      "Please select a valid subscription plan"
    ),
  billingPeriod: z
    .string({ error: "Please select billing period" })
    .min(1, "Please select billing period")
    .refine(
      (val) => billingPeriods.map((p) => p.id).includes(val),
      "Please select a valid billing period"
    ),
  addons: z
    .array(z.string(), { error: "Please select a valid addon" })
    .min(1, "Please select at least one add-on")
    .max(3, "A maximum of 3 addons are allowed")
    .refine((val: string[]) =>
      val.every((addon) => addons.some((a) => addon === a))
    ),
  emailNotifications: z.boolean(),
});

const SubscriptionForm: React.FC = () => {
  const formId = "subscription-form";
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      plan: "",
      billingPeriod: "",
      addons: [],
      emailNotifications: true,
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    // do something with the ata
    console.log(data);
  };

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle>Let&apos;s do it.</CardTitle>
        <CardDescription>
          Manage your subscription information here.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} id={formId}>
          <FieldGroup>
            <Controller
              name="plan"
              control={form.control}
              render={({ field, fieldState }) => (
                <FieldSet data-invalid={fieldState.invalid}>
                  <FieldLegend>Subscription plan</FieldLegend>
                  <FieldDescription>
                    Choose plan that suites your needs.
                  </FieldDescription>

                  <RadioGroup
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                    aria-invalid={fieldState.invalid}
                  >
                    {plans.map((plan, indx) => (
                      <FieldLabel
                      
                        key={plan.id}
                        htmlFor={`${formId}-plan-${indx}`}
                      >
                        <Field  orientation={"horizontal"}>
                          <FieldContent>
                            <FieldTitle> {plan.title} </FieldTitle>
                            <FieldDescription>
                              {plan.description}
                            </FieldDescription>
                          </FieldContent>

                          <RadioGroupItem
                            value={plan.id}
                            id={`${formId}.plan.${indx}`}
                          />
                        </Field>
                      </FieldLabel>
                    ))}
                  </RadioGroup>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldSet>
              )}
            />
            <FieldSeparator />

            <Controller
              name="billingPeriod"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldTitle>Select billing period</FieldTitle>
                  <FieldDescription>
                    Choose how often you want to be billed
                  </FieldDescription>

                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="min-w-[250px]">
                      <SelectValue placeholder={"Select..."} />
                    </SelectTrigger>

                    <SelectContent>
                      {billingPeriods.map((period) => (
                        <SelectItem key={period.id} value={period.id}>
                          {period.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <FieldSeparator />

            <Controller
              name="addons"
              control={form.control}
              render={({ field, fieldState }) => (
                <FieldSet>
                  <FieldLegend>Add-ons</FieldLegend>
                  <FieldDescription>
                    Choose additional features that you may like
                  </FieldDescription>

                  <FieldGroup data-slot="checkbox-group">
                    {addons.map((addon, indx) => (
                      <Field
                        key={addon.id}
                        data-invalid={fieldState.invalid}
                        orientation={"horizontal"}
                      >
                        <Checkbox
                          id={`${formId}-addons-${indx}`}
                          aria-invalid={fieldState.invalid}
                          name={field.name}
                          checked={field.value.includes(addon.id)}
                          onCheckedChange={(checked) => {
                            const newValue = checked
                              ? [...field.value, addon.id]
                              : field.value.filter((val) => val != addon.id);
                            field.onChange(newValue);
                            field.onBlur();
                          }}
                        />
                        <FieldContent>
                          <FieldTitle> {addon.title} </FieldTitle>
                          <FieldDescription>
                            {addon.description}
                          </FieldDescription>
                        </FieldContent>
                      </Field>
                    ))}
                  </FieldGroup>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldSet>
              )}
            />
            <FieldSeparator />
            <Controller
              name="emailNotifications"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  orientation={"horizontal"}
                >
                  <FieldContent>
                    <FieldTitle>Email Notifications</FieldTitle>
                    <FieldDescription>
                      Enable email notifications to receive updates emails.
                    </FieldDescription>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </FieldContent>

                  <Checkbox
                    id={`${formId}-email-notifications`}
                    aria-invalid={fieldState.invalid}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter>
        <Field orientation={"horizontal"}>
          <Button
            type="button"
            variant={"outline"}
            onClick={() => form.reset()}
          >
            Reset
          </Button>
          <Button form={formId} type="submit">
            Save
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
};

export default SubscriptionForm;
