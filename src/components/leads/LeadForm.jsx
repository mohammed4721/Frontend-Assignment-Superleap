import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leadFormSchema } from '../../utils/validators';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Card from '../ui/Card';

const defaultValues = {
  name: '',
  email: '',
  phone: '',
  source: '',
};

export default function LeadForm({
  initialValues,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Save lead',
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(leadFormSchema),
    defaultValues: initialValues ?? defaultValues,
    mode: 'onChange',
  });

  return (
    <Card className="mx-auto max-w-2xl p-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        <Input
          label="Name"
          required
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          label="Email"
          type="email"
          required
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Phone"
          type="tel"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <Input
          label="Source"
          placeholder="e.g. Website, Referral"
          error={errors.source?.message}
          {...register('source')}
        />

        <section className="flex justify-end gap-3 border-t border-indigo-50 pt-6">
          <Button type="submit" disabled={!isValid || isSubmitting}>
            {isSubmitting ? 'Saving...' : submitLabel}
          </Button>
        </section>
      </form>
    </Card>
  );
}
