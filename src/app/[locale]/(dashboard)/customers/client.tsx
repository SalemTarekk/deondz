"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Modal } from "@/shared/ui/Modal";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Card, CardContent } from "@/shared/ui/Card";
import { Search, Plus, Pencil, Trash2, Users } from "lucide-react";
import { createCustomer, updateCustomer, deleteCustomer } from "@/features/customers/customer.actions";
import Link from "next/link";

type Customer = {
  id: string;
  name: string;
  phone: string | null;
  address: string | null;
  _count: { debts: number };
};

export function CustomersClient({ customers: initial }: { customers: Customer[] }) {
  const [search, setSearch] = useState("");
  const [customers, setCustomers] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [deleting, setDeleting] = useState<Customer | null>(null);
  const [msg, setMsg] = useState("");

  const filtered = customers.filter(
    (c) => c.name.includes(search) || (c.phone && c.phone.includes(search)),
  );

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      if (editing) {
        await updateCustomer(editing.id, data);
        setCustomers((prev) =>
          prev.map((c) =>
            c.id === editing.id
              ? { ...c, name: data.get("name") as string, phone: data.get("phone") as string, address: data.get("address") as string }
              : c,
          ),
        );
      } else {
        await createCustomer(data);
        const name = data.get("name") as string;
        const phone = data.get("phone") as string;
        const address = data.get("address") as string;
        const tempId = crypto.randomUUID();
        setCustomers((prev) => [{ id: tempId, name, phone, address, _count: { debts: 0 } }, ...prev]);
      }
      setModalOpen(false);
      setEditing(null);
    } catch {
      setMsg("حدث خطأ. حاول مرة أخرى.");
    }
    setLoading(false);
  }

  async function handleDelete() {
    if (!deleting) return;
    setLoading(true);
    try {
      await deleteCustomer(deleting.id);
      setCustomers((prev) => prev.filter((c) => c.id !== deleting.id));
      setDeleting(null);
    } catch {
      setMsg("حدث خطأ أثناء الحذف");
    }
    setLoading(false);
  }

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث عن زبون..."
            className="flex h-10 w-full rounded-lg border border-border bg-background pr-10 pl-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>
        <Button onClick={() => { setEditing(null); setModalOpen(true); }}>
          <Plus className="h-4 w-4" /> إضافة زبون
        </Button>
      </div>

      {msg && <p className="text-sm text-destructive">{msg}</p>}

      {filtered.length === 0 ? (
        <EmptyState icon={Users} title="لا يوجد زبائن" description="أضف أول زبون لتبدأ" />
      ) : (
        <>
          <div className="hidden sm:block">
            <div className="rounded-lg border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-right p-4 font-medium text-muted-foreground">الاسم</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">الهاتف</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">عدد الديون</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">إجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c) => (
                    <tr key={c.id} className="border-b hover:bg-muted/50">
                      <td className="p-4">
                        <Link href={`/customers/${c.id}`} className="font-medium hover:text-primary">{c.name}</Link>
                      </td>
                      <td className="p-4 text-muted-foreground">{c.phone || "—"}</td>
                      <td className="p-4 text-muted-foreground">{c._count.debts}</td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => { setEditing(c); setModalOpen(true); }}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => setDeleting(c)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="sm:hidden space-y-3">
            {filtered.map((c) => (
              <Card key={c.id}>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Link href={`/customers/${c.id}`} className="font-medium hover:text-primary">{c.name}</Link>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => { setEditing(c); setModalOpen(true); }}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => setDeleting(c)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">هاتف: {c.phone || "—"}</p>
                  <p className="text-sm text-muted-foreground">الديون: {c._count.debts}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setEditing(null); }} title={editing ? "تعديل زبون" : "إضافة زبون"}>
        <form onSubmit={handleSave} className="space-y-4">
          <Input label="الاسم" name="name" defaultValue={editing?.name || ""} required placeholder="اسم الزبون" />
          <Input label="الهاتف" name="phone" defaultValue={editing?.phone || ""} placeholder="رقم الهاتف" />
          <Input label="العنوان" name="address" defaultValue={editing?.address || ""} placeholder="العنوان" />
          <div className="flex gap-3 justify-end">
            <Button variant="outline" type="button" onClick={() => { setModalOpen(false); setEditing(null); }}>إلغاء</Button>
            <Button type="submit" loading={loading}>{editing ? "حفظ التعديلات" : "إضافة"}</Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="حذف زبون">
        <p>هل أنت متأكد من حذف {deleting?.name}؟</p>
        <div className="flex gap-3 justify-end mt-4">
          <Button variant="outline" onClick={() => setDeleting(null)}>إلغاء</Button>
          <Button variant="destructive" loading={loading} onClick={handleDelete}>حذف</Button>
        </div>
      </Modal>
    </div>
  );
}
