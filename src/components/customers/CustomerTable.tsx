import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Mail, 
  Phone,
  Eye,
  Edit,
  Trash2
} from "lucide-react";

interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  status: "active" | "inactive" | "prospect";
  value: string;
  lastContact: string;
  phone?: string;
}

interface CustomerTableProps {
  isCompact?: boolean;
}

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@techcorp.com",
    company: "TechCorp Inc.",
    status: "active",
    value: "$12,500",
    lastContact: "2 days ago",
    phone: "+1 (555) 123-4567"
  },
  {
    id: "2", 
    name: "Michael Chen",
    email: "m.chen@innovate.io",
    company: "InnovateCorp",
    status: "prospect",
    value: "$8,750",
    lastContact: "1 week ago",
    phone: "+1 (555) 987-6543"
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily@globaltech.com", 
    company: "GlobalTech Ltd.",
    status: "active",
    value: "$15,200",
    lastContact: "Yesterday",
    phone: "+1 (555) 456-7890"
  },
  {
    id: "4",
    name: "David Thompson",
    email: "david@startupx.com",
    company: "StartupX",
    status: "inactive",
    value: "$5,400",
    lastContact: "2 weeks ago",
    phone: "+1 (555) 234-5678"
  },
  {
    id: "5",
    name: "Lisa Park",
    email: "lisa@futuretech.io",
    company: "FutureTech Solutions",
    status: "prospect",
    value: "$9,800",
    lastContact: "3 days ago",
    phone: "+1 (555) 345-6789"
  }
];

export function CustomerTable({ isCompact = false }: CustomerTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const displayedCustomers = isCompact ? mockCustomers.slice(0, 5) : mockCustomers;

  const filteredCustomers = displayedCustomers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "all" || customer.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: Customer["status"]) => {
    switch (status) {
      case "active":
        return "bg-crm-success/10 text-crm-success border-crm-success/20";
      case "prospect":
        return "bg-crm-warning/10 text-crm-warning border-crm-warning/20";
      case "inactive":
        return "bg-muted text-muted-foreground border-border";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <div className="space-y-4">
      {!isCompact && (
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between p-6 border-b border-border">
          <div className="flex-1 flex gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search customers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="prospect">Prospect</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <Button className="bg-gradient-primary text-white hover:opacity-90">
            Add Customer
          </Button>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-6 text-sm font-medium text-muted-foreground">Customer</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Company</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Value</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Last Contact</th>
              {!isCompact && (
                <th className="text-right py-3 px-6 text-sm font-medium text-muted-foreground">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((customer) => (
              <tr key={customer.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="py-4 px-6">
                  <div className="space-y-1">
                    <div className="font-medium text-foreground">{customer.name}</div>
                    <div className="text-sm text-muted-foreground flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      {customer.email}
                    </div>
                    {customer.phone && (
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {customer.phone}
                      </div>
                    )}
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="font-medium text-foreground">{customer.company}</div>
                </td>
                <td className="py-4 px-4">
                  <Badge className={cn("capitalize", getStatusColor(customer.status))}>
                    {customer.status}
                  </Badge>
                </td>
                <td className="py-4 px-4">
                  <div className="font-semibold text-foreground">{customer.value}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm text-muted-foreground">{customer.lastContact}</div>
                </td>
                {!isCompact && (
                  <td className="py-4 px-6">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No customers found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}