import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone, Building2, MapPin, Globe, Pencil, Plus } from "lucide-react";
import { ActivityTimeline } from "@/components/crm/ActivityTimeline";
import { ContactFormModal } from "@/components/crm/ContactFormModal";
import { CompanyFormModal } from "@/components/crm/CompanyFormModal";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Avatar,
  Button,
  Tabs,
  EmptyState,
  type TabItem,
} from "@/components/ui";
import { useContacts, useCompanies, useDeals, useActivities } from "@/hooks/useCrm";
import { useFinanceStore } from "@/stores/financeDataStore";
import { CATEGORY_LABEL } from "@/lib/crm";
import { formatCurrency } from "@/lib/format";
import type { Company, Contact, Deal, Activity } from "@/types";

export function ContactDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: contacts } = useContacts();
  const { data: companies } = useCompanies();
  const { data: deals } = useDeals();
  const { data: activities } = useActivities();
  const invoices = useFinanceStore((s) => s.invoices);

  const company = companies.find((c) => c.id === id);
  const contact = contacts.find((c) => c.id === id);

  if (!company && !contact) return <EmptyState title="Contact tidak ditemukan" />;

  return (
    <>
      <Button variant="ghost" size="sm" className="mb-2" onClick={() => navigate("/contacts")}>
        <ArrowLeft className="h-4 w-4" /> Contacts
      </Button>
      {company ? (
        <CompanyRecord
          company={company}
          contacts={contacts.filter((c) => c.companyId === company.id)}
          deals={deals.filter((d) => d.companyId === company.id)}
          invoices={invoices.filter((i) => i.companyId === company.id)}
          activities={activities}
        />
      ) : (
        <PersonRecord
          contact={contact!}
          company={companies.find((c) => c.id === contact!.companyId)}
          deals={deals.filter((d) => d.contactId === contact!.id)}
          activities={activities}
        />
      )}
    </>
  );
}

/* --------------------------------- Company -------------------------------- */

function CompanyRecord({
  company,
  contacts,
  deals,
  invoices,
  activities,
}: {
  company: Company;
  contacts: Contact[];
  deals: Deal[];
  invoices: { total: number; amountPaid: number }[];
  activities: Activity[];
}) {
  const [tab, setTab] = useState("info");
  const [edit, setEdit] = useState(false);
  const [addContact, setAddContact] = useState(false);

  const dealValue = deals.reduce((s, d) => s + d.amount, 0);
  const unpaid = invoices.filter((i) => i.total > i.amountPaid).length;
  const dealIds = new Set(deals.map((d) => d.id));
  const timeline = activities.filter(
    (a) =>
      (a.relatedTo.type === "company" && a.relatedTo.id === company.id) ||
      (a.relatedTo.type === "deal" && dealIds.has(a.relatedTo.id)),
  );

  const TABS: TabItem[] = [
    { value: "info", label: "Info" },
    { value: "contacts", label: `Contacts (${contacts.length})` },
  ];

  return (
    <>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-lg bg-primary/10 text-primary">
            <Building2 className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-xl font-semibold">{company.name}</h1>
            <p className="text-sm text-muted-foreground">{company.industry} · {CATEGORY_LABEL[company.category ?? "customer"]}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => setEdit(true)}><Pencil className="h-4 w-4" /> Edit</Button>
      </div>

      {/* Smart buttons */}
      <div className="mb-6 grid grid-cols-2 gap-3 tablet:grid-cols-4">
        <Smart label="Deals" value={String(deals.length)} sub={formatCurrency(dealValue)} />
        <Smart label="Invoices" value={String(invoices.length)} />
        <Smart label="Outstanding" value={String(unpaid)} sub="belum lunas" />
        <Smart label="People" value={String(contacts.length)} />
      </div>

      <div className="grid grid-cols-1 gap-6 desktop:grid-cols-3">
        <div className="desktop:col-span-2">
          <Card>
            <CardContent className="p-4">
              <Tabs items={TABS} value={tab} onChange={setTab} className="mb-4" />
              {tab === "info" ? (
                <div className="grid grid-cols-1 gap-3 text-sm tablet:grid-cols-2">
                  <Field label="Domain" value={company.domain} />
                  <Field label="Website" value={company.website} icon={Globe} />
                  <Field label="City" value={company.city} icon={MapPin} />
                  <Field label="Employees" value={company.size ? String(company.size) : undefined} />
                  <Field label="NPWP" value={company.npwp} />
                  <Field label="PKP" value={company.pkp ? "Ya" : undefined} />
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex justify-end">
                    <Button size="sm" variant="outline" onClick={() => setAddContact(true)}>
                      <Plus className="h-4 w-4" /> Add related contact
                    </Button>
                  </div>
                  {contacts.length === 0 && <p className="text-sm text-muted-foreground">Belum ada orang di perusahaan ini.</p>}
                  {contacts.map((c) => (
                    <Link key={c.id} to={`/contacts/${c.id}`} className="flex items-center gap-3 rounded-md border border-border px-3 py-2 hover:bg-muted">
                      <Avatar name={c.name} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{c.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{c.title || c.email}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="desktop:col-span-1">
          <CardHeader><CardTitle>Activity</CardTitle></CardHeader>
          <CardContent><ActivityTimeline activities={timeline} /></CardContent>
        </Card>
      </div>

      <CompanyFormModal open={edit} onClose={() => setEdit(false)} company={company} />
      <ContactFormModal open={addContact} onClose={() => setAddContact(false)} presetCompanyId={company.id} />
    </>
  );
}

/* ---------------------------------- Person -------------------------------- */

function PersonRecord({
  contact,
  company,
  deals,
  activities,
}: {
  contact: Contact;
  company?: Company;
  deals: Deal[];
  activities: Activity[];
}) {
  const [edit, setEdit] = useState(false);
  const dealIds = new Set(deals.map((d) => d.id));
  const timeline = activities.filter(
    (a) =>
      (a.relatedTo.type === "contact" && a.relatedTo.id === contact.id) ||
      (a.relatedTo.type === "deal" && dealIds.has(a.relatedTo.id)),
  );

  return (
    <>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Avatar name={contact.name} />
          <div>
            <h1 className="text-xl font-semibold">{contact.name}</h1>
            <p className="text-sm text-muted-foreground">{contact.title} · {CATEGORY_LABEL[contact.category ?? "none"]}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => setEdit(true)}><Pencil className="h-4 w-4" /> Edit</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 desktop:grid-cols-3">
        <div className="space-y-6 desktop:col-span-1">
          <Card>
            <CardHeader><CardTitle>Details</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <Line icon={Mail} value={contact.email} />
              <Line icon={Phone} value={contact.phone} />
              {contact.city && <Line icon={MapPin} value={contact.city} />}
              {company && (
                <Line icon={Building2} value={<Link to={`/contacts/${company.id}`} className="text-primary hover:underline">{company.name}</Link>} />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Associated deals</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {deals.length === 0 && <p className="text-sm text-muted-foreground">No deals.</p>}
              {deals.map((d) => (
                <Link key={d.id} to="/pipeline?tab=deals" className="flex items-center justify-between rounded-md border border-border px-3 py-2 text-sm hover:bg-muted">
                  <span className="truncate">{d.name}</span>
                  <span className="font-medium">{formatCurrency(d.amount)}</span>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="desktop:col-span-2">
          <CardHeader><CardTitle>Activity timeline</CardTitle></CardHeader>
          <CardContent><ActivityTimeline activities={timeline} /></CardContent>
        </Card>
      </div>

      <ContactFormModal open={edit} onClose={() => setEdit(false)} contact={contact} />
    </>
  );
}

/* --------------------------------- helpers -------------------------------- */

function Smart({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <Card className="p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-lg font-semibold">{value}</p>
      {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
    </Card>
  );
}

function Field({ label, value, icon: Icon }: { label: string; value?: string; icon?: typeof Mail }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="flex items-center gap-1.5">{Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground" />}{value || "—"}</p>
    </div>
  );
}

function Line({ icon: Icon, value }: { icon: typeof Mail; value: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <Icon className="h-4 w-4 shrink-0" />
      <span className="text-foreground">{value}</span>
    </div>
  );
}
