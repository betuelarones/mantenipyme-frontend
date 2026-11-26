import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { getErrorMessage } from '../../../lib/api';
import { useLogin } from '../hooks';

const loginSchema = z.object({
  email: z.email('Ingresa un correo válido.'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres.'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

interface LoginFormProps {
  onSuccess: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const login = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  async function submit(values: LoginFormValues) {
    await login.mutateAsync(values);
    onSuccess();
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(submit)}>
      {login.isError && (
        <div
          className="rounded-xl border border-[#e7c7bd] bg-[#fff4ef] px-4 py-3 text-sm text-[#8c2f25]"
          role="alert"
        >
          {getErrorMessage(login.error)}
        </div>
      )}
      <Input
        autoComplete="email"
        error={errors.email?.message}
        label="Correo electrónico"
        placeholder="nombre@empresa.com"
        prefix={<Mail aria-hidden="true" className="size-4" />}
        type="email"
        {...register('email')}
      />
      <div className="relative">
        <Input
          autoComplete="current-password"
          error={errors.password?.message}
          label="Contraseña"
          placeholder="Ingresa tu contraseña"
          prefix={<LockKeyhole aria-hidden="true" className="size-4" />}
          type={passwordVisible ? 'text' : 'password'}
          {...register('password')}
        />
        <button
          aria-label={passwordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          className="absolute right-3 top-[37px] grid size-8 place-items-center rounded-lg text-muted transition hover:bg-cream hover:text-slate"
          onClick={() => setPasswordVisible((visible) => !visible)}
          type="button"
        >
          {passwordVisible ? (
            <EyeOff aria-hidden="true" className="size-4" />
          ) : (
            <Eye aria-hidden="true" className="size-4" />
          )}
        </button>
      </div>
      <Button className="mt-1 w-full" loading={login.isPending} size="lg" type="submit">
        Ingresar
        <ArrowRight aria-hidden="true" className="size-4" />
      </Button>
    </form>
  );
}
