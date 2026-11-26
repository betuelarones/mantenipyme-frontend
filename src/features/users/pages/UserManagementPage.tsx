import { useState } from 'react';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { EmptyState, ErrorState } from '../../../components/ui/Feedback';
import { Spinner } from '../../../components/ui/Spinner';
import { getErrorMessage } from '../../../lib/api';
import { userRoles, type ManagedUser, type UserRole } from '../../../types';
import { useSaveUser, useSetUserActive, useUsers } from '../hooks';

interface UserFormState {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
}

const emptyForm: UserFormState = {
  fullName: '',
  email: '',
  password: '',
  role: 'OPERATOR',
};

const roleLabels: Record<UserRole, string> = {
  MANAGER: 'Administrador',
  OPERATOR: 'Operador',
  TECHNICIAN: 'Técnico',
};

export function UserManagementPage() {
  const usersQuery = useUsers();
  const saveUser = useSaveUser();
  const setActive = useSetUserActive();
  const [editing, setEditing] = useState<ManagedUser | null>(null);
  const [form, setForm] = useState<UserFormState>(emptyForm);
  const [formOpen, setFormOpen] = useState(false);

  function openCreate() {
    setEditing(null);
    setForm(emptyForm);
    setFormOpen(true);
  }

  function openEdit(user: ManagedUser) {
    setEditing(user);
    setForm({ fullName: user.fullName, email: user.email, password: '', role: user.role });
    setFormOpen(true);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await saveUser.mutateAsync({
      id: editing?.id,
      payload: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        role: form.role,
        ...(form.password && { password: form.password }),
      },
    });
    setFormOpen(false);
    setForm(emptyForm);
  }

  async function toggleActive(user: ManagedUser) {
    const action = user.active ? 'desactivar' : 'activar';
    if (!window.confirm(`¿Seguro que quieres ${action} a ${user.fullName}?`)) return;
    await setActive.mutateAsync({ id: user.id, active: !user.active });
  }

  return (
    <section>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">Accesos</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-slate">Usuarios</h1>
          <p className="mt-2 text-sm text-muted">Administra las cuentas y sus permisos.</p>
        </div>
        <Button onClick={openCreate}>Crear usuario</Button>
      </div>

      {(saveUser.isError || setActive.isError) && (
        <p className="mt-4 rounded-xl bg-[#fff4ef] p-3 text-sm text-[#8c2f25]" role="alert">
          {getErrorMessage(saveUser.error ?? setActive.error)}
        </p>
      )}
      {saveUser.isSuccess && (
        <p className="mt-4 rounded-xl bg-[#f1f7f1] p-3 text-sm text-[#42684b]" role="status">
          Los cambios del usuario se guardaron.
        </p>
      )}

      {formOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate/45 p-4" role="presentation">
          <Card className="w-full max-w-lg" role="dialog" aria-modal="true" aria-labelledby="user-form-title">
            <h2 id="user-form-title" className="font-display text-xl font-semibold text-slate">
              {editing ? 'Editar usuario' : 'Crear usuario'}
            </h2>
            <form className="mt-5 grid gap-4" onSubmit={(event) => void submit(event)}>
              <label className="grid gap-1.5 text-sm font-medium text-slate">
                Nombre
                <input required minLength={2} className="min-h-11 rounded-xl border border-line px-3" value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium text-slate">
                Correo
                <input required type="email" className="min-h-11 rounded-xl border border-line px-3" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium text-slate">
                {editing ? 'Nueva contraseña (opcional)' : 'Contraseña'}
                <input required={!editing} minLength={8} type="password" autoComplete="new-password" className="min-h-11 rounded-xl border border-line px-3" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium text-slate">
                Rol
                <select className="min-h-11 rounded-xl border border-line bg-white px-3" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value as UserRole })}>
                  {userRoles.map((role) => <option key={role} value={role}>{roleLabels[role]}</option>)}
                </select>
              </label>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="secondary" onClick={() => setFormOpen(false)}>Cancelar</Button>
                <Button type="submit" loading={saveUser.isPending}>{editing ? 'Guardar' : 'Crear cuenta'}</Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      <div className="mt-7">
        {usersQuery.isPending ? <Spinner /> : usersQuery.isError ? (
          <ErrorState message="No se pudo cargar la lista de usuarios." onRetry={() => void usersQuery.refetch()} />
        ) : usersQuery.data.length === 0 ? (
          <EmptyState title="Aún no hay usuarios" description="Crea cuentas para que tu equipo pueda acceder a la plataforma." />
        ) : (
          <Card className="overflow-x-auto p-0">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-[#f4f1eb] text-xs uppercase text-muted">
                <tr><th className="px-5 py-3">Nombre</th><th className="px-5 py-3">Correo</th><th className="px-5 py-3">Rol</th><th className="px-5 py-3">Estado</th><th className="px-5 py-3">Alta</th><th className="px-5 py-3">Acciones</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {usersQuery.data.map((user) => (
                  <tr key={user.id}>
                    <td className="px-5 py-4 font-semibold text-slate">{user.fullName}</td>
                    <td className="px-5 py-4 text-muted">{user.email}</td>
                    <td className="px-5 py-4">{roleLabels[user.role]}</td>
                    <td className="px-5 py-4">{user.active ? 'Activo' : 'Inactivo'}</td>
                    <td className="px-5 py-4 text-muted">{new Intl.DateTimeFormat('es-CL').format(new Date(user.createdAt))}</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <Button size="sm" variant="secondary" onClick={() => openEdit(user)}>Editar</Button>
                        <Button size="sm" variant="quiet" loading={setActive.isPending} onClick={() => void toggleActive(user)}>{user.active ? 'Desactivar' : 'Activar'}</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </section>
  );
}
