import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ChevronDown, ChevronUp, Zap, Flame, Droplets, Wifi, Trash2, Droplet, Plug } from "lucide-react";
import { api } from "@/lib/api";

const ICONS: Record<string, React.ReactNode> = {
  electric: <Zap className="w-4 h-4" />,
  gas:      <Flame className="w-4 h-4" />,
  oil:      <Droplet className="w-4 h-4" />,
  internet: <Wifi className="w-4 h-4" />,
  water:    <Droplets className="w-4 h-4" />,
  trash:    <Trash2 className="w-4 h-4" />,
};

const ICON_BG: Record<string, string> = {
  electric: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  gas:      "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
  oil:      "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
  internet: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  water:    "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400",
  trash:    "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
};

export function CityPage() {
  const { id } = useParams<{ id: string }>();
  const [city,      setCity]      = useState<any>(null);
  const [utilities, setUtilities] = useState<any[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [expanded,  setExpanded]  = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    Promise.all([api.getCity(id), api.getUtilities(id)])
      .then(([c, u]) => {
        setCity(c.data);
        setUtilities(u.data);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground pt-8">
      <Plug className="w-4 h-4 animate-pulse" />
      Loading utility data...
    </div>
  );

  if (!city) return <p className="text-sm text-muted-foreground">City not found.</p>;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Utility comparison</p>
        <h1 className="text-2xl font-semibold tracking-tight">{city.name}, {city.state}</h1>
      </div>

      <div className="w-full bg-muted border border-dashed rounded-lg flex items-center justify-center h-16 text-xs text-muted-foreground tracking-widest">
        ADVERTISEMENT
      </div>

      {utilities.length === 0 && (
        <p className="text-sm text-muted-foreground">No utility data available for this area yet.</p>
      )}

      <div className="flex flex-col gap-3">
        {utilities.map(u => (
          <Card key={u.utilityType} className="overflow-hidden">
            <button
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/40 transition-colors"
              onClick={() => setExpanded(expanded === u.utilityType ? null : u.utilityType)}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${ICON_BG[u.utilityType]}`}>
                {ICONS[u.utilityType] ?? <Plug className="w-4 h-4" />}
              </div>
              <div className="flex-1 text-left">
                <div className="text-sm font-medium capitalize">{u.utilityType}</div>
                <div className="text-xs text-muted-foreground">
                  {u.providers.length} provider{u.providers.length !== 1 ? "s" : ""} available
                </div>
              </div>
              {expanded === u.utilityType
                ? <ChevronUp className="w-4 h-4 text-muted-foreground" />
                : <ChevronDown className="w-4 h-4 text-muted-foreground" />
              }
            </button>

            {expanded === u.utilityType && (
              <>
                <Separator />
                <div className="divide-y divide-border">
                  {u.providers.map((p: any) => (
                    <div key={p.id} className="px-4 py-3 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate">{p.name}</div>
                        {p.unitLabel && (
                          <div className="text-xs text-muted-foreground">
                            {p.unitRate} {p.unitLabel}
                          </div>
                        )}
                      </div>
                      <div className="text-right flex flex-col items-end gap-1 flex-shrink-0">
                        {p.avgMonthly && (
                          <span className="text-sm font-semibold">
                            ${p.avgMonthly}
                            <span className="text-xs font-normal text-muted-foreground">/mo</span>
                          </span>
                        )}
                        <Badge className="text-xs">
                          {p.isNational ? "National" : "Local"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}