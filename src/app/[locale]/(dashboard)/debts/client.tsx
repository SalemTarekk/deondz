"use client";

import { useState } from "react";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";
import { Modal } from "@/shared/ui/Modal";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Badge } from "@/shared/ui/Badge";
import { Card, CardContent } from "@/shared/ui/Card";
import { Search, Plus, DollarSign, CreditCard } from "lucide-react";
import { createDebt, deleteDebt } from "@/features/debts/debt.actions";
import { createPayment } from "@/features/payments/payment.actions";
import { useRouter } from "@/i18n/routing";

type Debt = {
  id: string;
  customerId: string;
  amount: number;
  paidAmount: number;
  status: string;
  dueDate: Date | null;
  description: string | null;
  createdAt: Date;
  customer: { id: string; name: string };
  payments: Array<{ id: string; amount: number }>;
};

type Customer = { id: string; name: string };

export function DebtsClient({ debts: initial, customers }: { debts: Debt[]; customers: Customer[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [debts, setDebts] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [payModal, setPayModal] = useState<Debt | null>(null);
  const [msg, setMsg] = useState("");

  const filtered = debts.filter((d) => {
    const matchesStatus = filter === "all" || d.status === filter;
    const matchesSearch = d.customer.name.includes(search);
    return matchesStatus && matchesSearch;
  });

  const statusColors: Record<string, "warning" | "success" | "danger" | "default"> = {
    active: "warning",
    paid: "success",
    overdue: "danger",
  };

  async function handleAddDebt(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      await createDebt(data);
      setAddModalOpen(false);
      router.refresh();
    } catch {
      setMsg("حدث خطأ أثناء إضافة الدين");
    }
    setLoading(false);
  }

  async function handlePay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!payModal) return;
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      await createPayment(payModal.id, data);
      setPayModal(null);
      router.refresh();
    } catch {
      setMsg("حدث خطأ أثناء تسجيل الدفعة");
    }
    setLoading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذا الدين؟")) return;
    setLoading(true);
    try {
      await deleteDebt(id);
      setDebts((prev) => prev.filter((d) => d.id !== id));
    } catch {
      setMsg("حدث خطأ أثناء الحذف");
    }
    setLoading(false);
  }

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث باسم الزبون..."
            className="flex h-10 w-full rounded-lg border border-border bg-background pr-10 pl-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          {["all", "active", "paid", "overdue"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${filter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-border"}`}
            >
              {f === "all" ? "الكل" : f === "active" ? "نشط" : f === "paid" ? "مدفوع" : "متأخر"}
            </button>
          ))}
        </div>
        <Button onClick={() => setAddModalOpen(true)}>
          <Plus className="h-4 w-4" /> إضافة دين
        </Button>
      </div>

      {msg && <p className="text-sm text-destructive">{msg}</p>}

      {filtered.length === 0 ? (
        <EmptyState icon={CreditCard} title="لا توجد ديون" description={search || filter !== "all" ? "لا توجد نتائج للبحث" : "أضف أول دين لتبدأ"} />
      ) : (
        <>
          <div className="hidden sm:block">
            <div className="rounded-lg border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="text-right p-4 font-medium text-muted-foreground">الزبون</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">المبلغ</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">مدفوع</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">المتبقي</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">تاريخ الاستحقاق</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">الحالة</th>
                    <th className="text-right p-4 font-medium text-muted-foreground">إجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((d) => (
                    <tr key={d.id} className="border-b hover:bg-muted/50">
                      <td className="p-4 font-medium">{d.customer.name}</td>
                      <td className="p-4">{d.amount.toLocaleString()} د.ج</td>
                      <td className="p-4 text-muted-foreground">{d.paidAmount.toLocaleString()} د.ج</td>
                      <td className="p-4 text-muted-foreground">{(d.amount - d.paidAmount).toLocaleString()} د.ج</td>
                      <td className="p-4 text-muted-foreground">
                        {d.dueDate ? new Date(d.dueDate).toLocaleDateString("ar-DZ") : "—"}
                      </td>
                      <td className="p-4">
                        <Badge variant={statusColors[d.status] || "default"}>{d.status}</Badge>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          {d.status !== "paid" && (
                            <Button variant="ghost" size="sm" onClick={() => setPayModal(d)}>
                              <DollarSign className="h-4 w-4" />
                            </Button>
                          )}
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(d.id)}>
                            حذف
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
            {filtered.map((d) => (
              <Card key={d.id}>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{d.customer.name}</span>
                    <Badge variant={statusColors[d.status] || "default"}>{d.status}</Badge>
                  </div>
                  <p className="text-lg font-bold">{d.amount.toLocaleString()} د.ج</p>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>مدفوع: {d.paidAmount.toLocaleString()} د.ج</span>
                    <span>متبقي: {(d.amount - d.paidAmount).toLocaleString()} د.ج</span>
                  </div>
                  {d.dueDate && <p className="text-xs text-muted-foreground">تاريخ: {new Date(d.dueDate).toLocaleDateString("ar-DZ")}</p>}
                  <div className="flex gap-2 pt-2">
                    {d.status !== "paid" && (
                      <Button size="sm" variant="secondary" onClick={() => setPayModal(d)}>
                        <DollarSign className="h-4 w-4" /> تسديد
                      </Button>
                    )}
                    <Button size="sm" variant="ghost" onClick={() => handleDelete(d.id)}>حذف</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      <Modal open={addModalOpen} onClose={() => setAddModalOpen(false)} title="إضافة دين جديد">
        <form onSubmit={handleAddDebt} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">الزبون</label>
            <select name="customerId" required className="flex h-10 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <option value="">اختر زبون</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <Input label="المبلغ (د.ج)" name="amount" type="number" required placeholder="10000" />
          <Input label="الوصف" name="description" placeholder="وصف الدين" />
          <Input label="تاريخ الاستحقاق" name="dueDate" type="date" />
          <div className="flex gap-3 justify-end">
            <Button variant="outline" type="button" onClick={() => setAddModalOpen(false)}>إلغاء</Button>
            <Button type="submit" loading={loading}>إضافة</Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!payModal} onClose={() => setPayModal(null)} title="تسديد دفعة">
        {payModal && (
          <form onSubmit={handlePay} className="space-y-4">
            <p className="text-sm text-muted-foreground">
              الدين: {payModal.amount.toLocaleString()} د.ج | المتبقي: {(payModal.amount - payModal.paidAmount).toLocaleString()} د.ج
            </p>
            <Input label="المبلغ" name="amount" type="number" required max={payModal.amount - payModal.paidAmount} placeholder="المبلغ المدفوع" />
            <div className="flex gap-3 justify-end">
              <Button variant="outline" type="button" onClick={() => setPayModal(null)}>إلغاء</Button>
              <Button type="submit" loading={loading}>تسديد</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
