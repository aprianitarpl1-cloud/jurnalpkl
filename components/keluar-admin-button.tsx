import { keluarAdmin } from "@/app/actions/admin";

export default function KeluarAdminButton() {
  return (
    <form action={keluarAdmin}>
      <button
        type="submit"
        className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
      >
        Keluar
      </button>
    </form>
  );
}