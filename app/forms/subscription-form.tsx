import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
    .string({ error: "Please select a subscription plan" })
    .min(1, "Please select a subscription plan"),
  billingPeriod: z
    .string({ error: "Please select a billing period" })
    .min(1, "Please select a billing period")
    .refine((val: string) =>
      billingPeriods.map((p) => p.id).some((period) => period === val)
    ),
  addons: z
    .array(z.string())
    .min(1, "Please select at least one addon")
    .max(3, "You can only select up to 3 addons")
    .refine(
      (selectedAddons: string[]) =>
        selectedAddons.every((selectedAddon) =>
          addons.some((addon) => addon.id === selectedAddon)
        ),
      { error: "You have selected an invalid addon" }
    ),
  emailNotifications: z.boolean(),
});

const SubscriptionForm: React.FC = () => {
  const formId = "subscripton-form";
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      addons: [],
      billingPeriod: "",
      emailNotifications: true,
      plan: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log(data);
  };

  return (
    <Card className="w-full sm:max-w-md">
      <CardContent>
        <form id={formId} onSubmit={form.handleSubmit(onSubmit)} method="POST">
          <FieldGroup>
            {/* subscription plan */}
            <Controller
              control={form.control}
              name="plan"
              render={({ field, fieldState }) => (
                <FieldSet data-invalid={fieldState.invalid}>
                  <FieldLegend>Subscription plan</FieldLegend>
                  <FieldDescription>
                    Choose a plan that best suites your needs.
                  </FieldDescription>
                  <RadioGroup
                    value={field.value}
                    onValueChange={field.onChange}
                    name={field.name}
                  >
                    {plans.map((plan) => (
                      <FieldLabel
                        key={plan.id}
                        htmlFor={`${formId}-plan-${plan.id}`}
                      >
                        <Field orientation={"horizontal"}>
                          <FieldContent>
                            <FieldTitle> {plan.title} </FieldTitle>
                            <FieldDescription>
                              {plan.description}
                            </FieldDescription>
                          </FieldContent>

                          <RadioGroupItem
                            aria-invalid={fieldState.invalid}
                            value={plan.id}
                            id={`${formId}-plan-${plan.id}`}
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

            <FieldSeparator className="my-3" />

            {/* billing period */}
            <Controller
              control={form.control}
              name="billingPeriod"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLegend>Billing Period</FieldLegend>
                  <FieldDescription>
                    Select how often you want to be billed
                  </FieldDescription>

                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>

                    <SelectContent>
                      {billingPeriods.map((billingPeriod) => (
                        <SelectItem
                          key={billingPeriod.id}
                          value={billingPeriod.id}
                        >
                          {billingPeriod.title}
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

            <FieldSeparator className="my-3" />

            {/* Addons */}
            <Controller
              control={form.control}
              name="addons"
              render={({ field, fieldState }) => (
                <FieldSet data-slot="checkbox-group">
                  <FieldLegend>Add-ons</FieldLegend>
                  <FieldDescription>
                    Please select at least one additional feature that you would
                    like
                  </FieldDescription>

                  <FieldGroup data-invalid={fieldState.invalid}>
                    {addons.map((addon) => (
                      <FieldLabel
                        htmlFor={`${formId}-addons-${addon.id}`}
                        key={addon.id}
                      >
                        <Field orientation={"horizontal"}>
                          <Checkbox
                            id={`${formId}-addons-${addon.id}`}
                            checked={field.value.includes(addon.id)}
                            onCheckedChange={(checked) => {
                              const newValue = checked
                                ? [...field.value, addon.id]
                                : field.value.filter((val) => val !== addon.id);
                              field.onChange(newValue);
                              field.onBlur();
                            }}
                            aria-invalid={fieldState.invalid}
                          />
                          <FieldContent>
                            <FieldTitle>{addon.title}</FieldTitle>
                            <FieldDescription>
                              {addon.description}
                            </FieldDescription>
                          </FieldContent>
                        </Field>
                      </FieldLabel>
                    ))}
                  </FieldGroup>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </FieldSet>
              )}
            />

            <FieldSeparator className="my-3" />

            {/* email notifications */}
            <Controller
              control={form.control}
              name="emailNotifications"
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  orientation={"horizontal"}
                >
                  <FieldContent>
                    <FieldTitle>Email Notifications</FieldTitle>
                    <FieldDescription>
                      Enable email notifications to get important updates
                      regarding to your subscription
                    </FieldDescription>

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </FieldContent>

                  <Checkbox
                    onCheckedChange={field.onChange}
                    checked={field.value}
                    aria-invalid={fieldState.invalid}
                    id={`${formId}-emailNotifications`}
                    name={field.name}
                  />
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="gap-3">
        <Button variant="outline" type="button" onClick={form.reset}>
          Reset
        </Button>
        <Button form={formId} type="submit">
          Save
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SubscriptionForm;
