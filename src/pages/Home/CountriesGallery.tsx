import { useEffect, useState, useMemo, useCallback } from "react";
import countries from "@/data.json";
import { Search, Loader2, AlertTriangle, RotateCcw } from "lucide-react";
import Select from "@/components/Select";
import Card from "./Card";

export type Country = (typeof countries)[number];

const CountriesGallery = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [allCountries] = useState<Country[]>(countries);
  const [selectedFilter, setSelectedFilter] = useState<string>("");
  const [filteredCountries, setFilteredCountries] =
    useState<Country[]>(countries);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const regionOptions = useMemo(() => {
    const regions = [
      "Africa",
      "Americas",
      "Asia",
      "Europe",
      "Oceania",
      "Polar"
    ];
    return regions.map((region) => ({
      value: region,
      label: region
    }));
  }, []);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchQuery(e.target.value);
    },
    []
  );

  const handleFilterChange = useCallback((value: string) => {
    setSelectedFilter(value);
  }, []);

  const filteredCountriesForDisplay = useMemo(() => {
    try {
      if (searchQuery) {
        const filtered = allCountries.filter((country) => {
          if (!country || !country.name) return false;
          return country.name.toLowerCase().includes(searchQuery.toLowerCase());
        });
        return filtered;
      } else if (selectedFilter) {
        const filtered = allCountries.filter((country) => {
          if (!country || !country.region) return false;
          return country.region === selectedFilter;
        });
        return filtered;
      }
      return allCountries;
    } catch (err) {
      console.error("Error filtering countries:", err);
      setError("Failed to filter countries. Please try again.");
      return allCountries;
    }
  }, [searchQuery, selectedFilter, allCountries]);

  const LoadingSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 py-4">
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={i}
          className="bg-card shadow-xs rounded-sm overflow-hidden animate-pulse"
        >
          <div className="w-full h-44 bg-muted"></div>
          <div className="p-6 space-y-3">
            <div className="h-6 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
            <div className="h-4 bg-muted rounded w-1/3"></div>
          </div>
        </div>
      ))}
    </div>
  );

  const NoResults = () => (
    <div className="text-center py-12">
      <h3 className="text-xl font-semibold text-foreground mb-2">
        No countries found
      </h3>
      <p className="text-muted-foreground">
        {searchQuery
          ? `No countries match "${searchQuery}". Try a different search term.`
          : `No countries found in the ${selectedFilter} region.`}
      </p>
    </div>
  );

  const ErrorState = () => (
    <div className="text-center py-12">
      <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
      <h3 className="text-xl font-semibold text-foreground mb-2">
        Something went wrong
      </h3>
      <p className="text-muted-foreground mb-4">{error}</p>
      <button
        onClick={() => {
          setError(null);
          setSearchQuery("");
          setSelectedFilter("");
        }}
        className="inline-flex items-center gap-2 bg-card shadow-sm rounded-sm text-foreground hover:shadow-md transition-shadow px-4 py-2"
      >
        <RotateCcw className="h-4 w-4" />
        Try Again
      </button>
    </div>
  );

  useEffect(() => {
    try {
      setError(null); // Clear any previous errors

      if (searchQuery) {
        setSelectedFilter("");
        setIsSearching(true);
        const timeout = setTimeout(() => {
          try {
            setFilteredCountries(filteredCountriesForDisplay);
            setIsSearching(false);
          } catch (err) {
            console.error("Error during search:", err);
            setError("Search failed. Please try again.");
            setIsSearching(false);
          }
        }, 300);

        return () => clearTimeout(timeout);
      } else if (selectedFilter) {
        setIsLoading(true);
        const timeout = setTimeout(() => {
          try {
            setFilteredCountries(filteredCountriesForDisplay);
            setIsLoading(false);
          } catch (err) {
            console.error("Error during filtering:", err);
            setError("Filtering failed. Please try again.");
            setIsLoading(false);
          }
        }, 300);

        return () => clearTimeout(timeout);
      } else {
        // Immediately reset when both search and filter are cleared
        setFilteredCountries(filteredCountriesForDisplay);
        setIsSearching(false);
        setIsLoading(false);
      }
    } catch (err) {
      console.error("Unexpected error in useEffect:", err);
      setError("An unexpected error occurred. Please refresh the page.");
      setIsLoading(false);
      setIsSearching(false);
    }
  }, [searchQuery, selectedFilter, filteredCountriesForDisplay]);

  return (
    <div>
      <div>
        <div className="flex justify-between items-center flex-wrap gap-4 mb-6">
          <div className="flex px-6 py-4 gap-4 bg-card shadow-sm text-foreground rounded-sm w-md relative">
            {isSearching && searchQuery ? (
              <Loader2 className="h-5 w-5 text-foreground animate-spin" />
            ) : (
              <Search className="h-5 w-5 text-foreground" />
            )}
            <input
              className="w-full outline-none bg-transparent text-foreground placeholder:text-muted-foreground"
              type="text"
              placeholder="Search for a country..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
          <Select
            value={selectedFilter}
            onValueChange={handleFilterChange}
            options={regionOptions}
            placeholder="Filter by Region"
            className="w-48"
          />
        </div>
      </div>

      {/* Error, Loading, and Content states */}
      {error ? (
        <ErrorState />
      ) : (isSearching && searchQuery) || isLoading ? (
        <LoadingSkeleton />
      ) : filteredCountries.length === 0 ? (
        <NoResults />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 py-4">
          {filteredCountries.map((country) => (
            <Card key={country.alpha3Code} country={country} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CountriesGallery;
