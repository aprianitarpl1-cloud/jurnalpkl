import { keluar } from "@/app/actions/murid";

export default function KeluarMuridButton() {
  return (
    <form action={keluar}>
      <button
        type="submit"
        className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
      >
        Keluar
      </button>
    </form>
  );
}