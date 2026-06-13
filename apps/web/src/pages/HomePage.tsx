import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { api } from "@/lib/api";

export function HomePage() {
  const [query,   setQuery]   = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function search() {
    if (query.length < 2) return;
    setLoading(true);
    try {
      const { data } = await api.searchCities(query);
      setResults(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2 pt-4">
        <h1 className="text-3xl font-semibold tracking-tight">
          Know what you'll pay before you move.
        </h1>
        <p className="text-muted-foreground">
          Search any US city or ZIP code to compare electricity, gas, internet, water, and more — side by side.
        </p>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="City, state or ZIP — e.g. Boston, MA"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === "Enter" && search()}
          />
        </div>
        <Button onClick={search} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </Button>
      </div>

      {results.length > 0 && (
        <div className="flex flex-col gap-2">
          {results.map(city => (
            <Card
              key={city.id}
              className="px-4 py-3 cursor-pointer hover:border-primary/50 transition-colors group"
              onClick={() => navigate(`/city/${city.id}`)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{city.name}</span>
                  <span className="text-sm text-muted-foreground">{city.state}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </Card>
          ))}
        </div>
      )}

      {results.length === 0 && query.length >= 2 && !loading && (
        <p className="text-sm text-muted-foreground">No cities found. Try a different search.</p>
      )}

      {results.length === 0 && query.length === 0 && (
        <div className="grid grid-cols-3 gap-4 pt-2">
          {[
            { label: "Utility types", value: "6+" },
            { label: "Cities covered", value: "30k+" },
            { label: "Providers tracked", value: "500+" },
          ].map(stat => (
            <Card key={stat.label} className="p-4 flex flex-col gap-1">
              <span className="text-2xl font-semibold text-primary">{stat.value}</span>
              <span className="text-xs text-muted-foreground">{stat.label}</span>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}