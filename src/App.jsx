import { useState } from "react";
import {
  useGetUsersQuery,
  useAddUserMutation,
  useDeleteUserMutation,
} from "./features/UsersSlice";

import AddModal from "./model/AddModal";

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";

const getEmailDomain = (email = "") => email.split("@")[1] || "No domain";

const App = () => {
  const { data, error, isLoading, isError, isFetching } = useGetUsersQuery();

  const [addUser, { isLoading: isAddingUser }] = useAddUserMutation();
  const [deleteUser, { isLoading: isDeletingUser }] = useDeleteUserMutation();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [actionError, setActionError] = useState("");

  const users = data ?? [];
  const totalUsers = users.length;
  const usersWithEmail = users.filter((user) => user.email?.trim()).length;
  const uniqueDomains = new Set(
    users.map((user) => getEmailDomain(user.email)).filter(Boolean),
  ).size;
  const lastUser = users[users.length - 1];
  const isMutating = isAddingUser || isDeletingUser;

  const statCards = [
    {
      label: "Total users",
      value: totalUsers,
      detail: "Ro'yxatda faol yozuvlar",
      accentClassName: "bg-white",
    },
    {
      label: "Ready emails",
      value: usersWithEmail,
      detail: "Email maydoni to'lgan foydalanuvchilar",
      accentClassName: "bg-zinc-50",
    },
    {
      label: "Domains",
      value: uniqueDomains,
      detail: "Email domenlar soni",
      accentClassName: "bg-neutral-100",
    },
    {
      label: "Latest record",
      value: lastUser?.name ?? "No users",
      detail: "Oxirgi ko'rinayotgan yozuv",
      accentClassName: "bg-stone-100",
    },
  ];

  const openAddModal = () => {
    setActionError("");
    setIsAddModalOpen(true);
  };

  const closeAddModal = () => {
    setIsAddModalOpen(false);
  };

  const handleAddUser = async (newUser) => {
    try {
      setActionError("");
      await addUser(newUser).unwrap();
      closeAddModal();
    } catch {
      setActionError("User qo'shishda xatolik yuz berdi.");
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      setActionError("");
      await deleteUser(id).unwrap();
    } catch {
      setActionError("User o'chirishda xatolik yuz berdi.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md rounded-[28px] border border-zinc-200 bg-white p-8 text-center shadow-[0_18px_45px_rgba(24,24,27,0.08)]">
          <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-zinc-900" />
          <h1 className="text-2xl font-black text-zinc-950">
            Loading users...
          </h1>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Ma'lumotlar olinmoqda, bir oz kuting.
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md rounded-[28px] border border-zinc-200 bg-white p-8 text-center shadow-[0_18px_45px_rgba(24,24,27,0.08)]">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-900 text-2xl text-white">
            !
          </div>
          <h1 className="text-2xl font-black text-zinc-950">Server error</h1>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Xatolik: {error?.status || "so'rov bajarilmadi"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-7rem] top-[-5rem] h-72 w-72 rounded-full bg-white/90 blur-3xl" />
        <div className="absolute right-[-6rem] top-24 h-80 w-80 rounded-full bg-zinc-200/70 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-zinc-300/30 blur-3xl" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[32px] border border-zinc-200 bg-white p-7 shadow-[0_20px_60px_rgba(24,24,27,0.08)] sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-zinc-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-600">
              User Control Center
              {isFetching && <span className="text-zinc-950">Syncing</span>}
            </div>

            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight text-zinc-950 sm:text-5xl">
              Simple dashboard with a clean black, white, and gray layout.
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-600 sm:text-base">
              Foydalanuvchilar ro'yxatini bir joyda boshqaring. Yangi user
              qo'shish va keraksizlarini o'chirish ishlari sodda, interfeys esa
              neytral ko'rinishda ushlab turildi.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={openAddModal}
                className="inline-flex h-12 items-center justify-center rounded-2xl border border-zinc-900 bg-zinc-900 px-6 font-semibold text-white shadow-sm transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-70"
                disabled={isMutating}
              >
                {isAddingUser ? "Adding..." : "Add New User"}
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            {statCards.map((card) => (
              <div
                key={card.label}
                className={`rounded-[28px] border border-zinc-200 p-5 shadow-sm ${card.accentClassName}`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
                  {card.label}
                </p>
                <p className="mt-3 text-3xl font-black text-zinc-950">
                  {card.value}
                </p>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {actionError && (
          <div className="rounded-[24px] border border-red-200 bg-red-50/90 px-5 py-4 text-sm font-medium text-red-600 shadow-sm">
            {actionError}
          </div>
        )}

        <section className="rounded-[32px] border border-zinc-200 bg-white p-6 shadow-[0_20px_60px_rgba(24,24,27,0.08)] sm:p-7">
          <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Team Records
              </p>
              <h2 className="mt-2 text-3xl font-black text-zinc-950">
                Users overview
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
                Har bir foydalanuvchi uchun email, username va asosiy
                boshqaruvlar ixcham ko'rinishda qoldirildi.
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-600">
              <p className="font-semibold text-zinc-900">Live status</p>
              <p className="mt-1">
                {isFetching
                  ? "Server bilan yangilanmoqda..."
                  : "Hammasi sinxron."}
              </p>
            </div>
          </div>

          {users.length === 0 ? (
            <div className="mt-6 rounded-[28px] border border-dashed border-zinc-300 bg-zinc-50 px-6 py-10 text-center">
              <p className="text-2xl font-black text-zinc-950">No users yet</p>
              <p className="mt-2 text-sm leading-6 text-zinc-500">
                Hozircha foydalanuvchi yo'q. Yangi yozuv qo'shish uchun Add New
                User tugmasidan foydalaning.
              </p>
            </div>
          ) : (
            <ul className="mt-6 grid gap-4 lg:grid-cols-2">
              {users.map((user) => (
                <li
                  key={user.id}
                  className="group flex h-full flex-col justify-between rounded-[28px] border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(24,24,27,0.10)]"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-zinc-900 text-lg font-black text-white shadow-sm">
                        {getInitials(user.name)}
                      </div>

                      <div className="min-w-0">
                        <p className="text-xl font-black text-zinc-950">
                          {user.name}
                        </p>
                        <p className="mt-2 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
                          @{user.username}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                          Email
                        </p>
                        <p className="mt-2 break-all text-sm font-medium text-zinc-700">
                          {user.email}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                          Domain
                        </p>
                        <p className="mt-2 text-sm font-medium text-zinc-700">
                          {getEmailDomain(user.email)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <button
                      onClick={() => handleDeleteUser(user.id)}
                      className="h-11 w-full rounded-2xl border border-zinc-900 bg-zinc-900 font-semibold text-white shadow-sm transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
                      disabled={isMutating}
                    >
                      {isDeletingUser ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      {isAddModalOpen && (
        <AddModal
          onAdd={handleAddUser}
          onClose={closeAddModal}
          isSubmitting={isAddingUser}
        />
      )}
    </div>
  );
};

export default App;
