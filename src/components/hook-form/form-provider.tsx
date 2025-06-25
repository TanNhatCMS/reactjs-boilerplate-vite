import { FormProvider as Form, type UseFormReturn } from "react-hook-form";

interface FormProviderProps {
  children: React.ReactNode;
  methods: UseFormReturn<any>;
  onSubmit: VoidFunction;
}

export default function FormProvider({
  children,
  methods,
  onSubmit,
}: FormProviderProps) {
  return (
    <Form {...methods}>
      <form onSubmit={onSubmit}>{children}</form>
    </Form>
  );
}
