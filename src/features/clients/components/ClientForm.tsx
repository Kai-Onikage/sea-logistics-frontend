import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { FunctionComponent } from "@/common/types";
import { clientSchema, type ClientFormData } from "@/features/clients/schema";
 
type ClientFormProps = {
  initialValues?: ClientFormData;
  submitLabel: string;
  isSubmitting: boolean;
  serverError: string | null;
  onSubmit: (data: ClientFormData) => void;
};
 
const fields: Array<{
  name: keyof ClientFormData;
  label: string;
  type: string;
}> = [
  { name: "name", label: "Назва клієнта", type: "text" },
  { name: "contactPerson", label: "Контактна особа", type: "text" },
  { name: "phone", label: "Телефон (+380...)", type: "tel" },
  { name: "email", label: "Email", type: "email" },
  { name: "country", label: "Країна", type: "text" },
  { name: "address", label: "Адреса", type: "text" },
];
 
const emptyValues: ClientFormData = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  country: "",
  address: "",
};
 
export const ClientForm = ({
  initialValues = emptyValues,
  submitLabel,
  isSubmitting,
  serverError,
  onSubmit,
}: ClientFormProps): FunctionComponent => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
    defaultValues: initialValues,
  });
 
  return (
    <form
      noValidate
      className="max-w-xl space-y-4"
      onSubmit={handleSubmit(onSubmit)}
    >
      {fields.map((field) => (
        <div key={field.name}>
          <label className="block font-medium" htmlFor={field.name}>
            {field.label}
          </label>
          <input
            className="w-full rounded border p-2"
            id={field.name}
            type={field.type}
            {...register(field.name)}
          />
          {errors[field.name] && (
            <p className="mt-1 text-sm text-red-500">
              {errors[field.name]?.message}
            </p>
          )}
        </div>
      ))}
 
      {serverError && (
        <p className="rounded bg-red-100 p-2 text-red-700">{serverError}</p>
      )}
 
      <button
        className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600 disabled:bg-gray-400"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Збереження..." : submitLabel}
      </button>
    </form>
  );
};
