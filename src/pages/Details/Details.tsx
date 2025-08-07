import { useSearchParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, AlertCircle, Home, Search } from "lucide-react";
import countries from "@/data.json";
import { type Country } from "@/pages/Home/CountriesGallery";

const Details = () => {
  const [searchParams] = useSearchParams();
  const [country, setCountry] = useState<Country | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const countryCode = searchParams.get("code");

  useEffect(() => {
    const findCountry = async () => {
      try {
        setIsLoading(true);
        setError(null);

        if (!countryCode) {
          setError("No country code provided in URL");
          setCountry(null);
          return;
        }

        if (countryCode.length !== 3) {
          setError(
            "Invalid country code format. Country codes must be 3 characters long."
          );
          setCountry(null);
          return;
        }

        // Simulate potential async operation (future API call)
        await new Promise((resolve) => setTimeout(resolve, 100));

        const foundCountry = countries.find(
          (c) => c.alpha3Code.toLowerCase() === countryCode.toLowerCase()
        );

        if (!foundCountry) {
          setError(
            `Country with code "${countryCode.toUpperCase()}" was not found.`
          );
          setCountry(null);
          return;
        }

        setCountry(foundCountry);
      } catch (err) {
        setError("An unexpected error occurred while loading country data.");
        setCountry(null);
        console.error("Error finding country:", err);
      } finally {
        setIsLoading(false);
      }
    };

    findCountry();
  }, [countryCode]);

  // Loading state component
  const LoadingState = () => (
    <main>
      <Link to="/" className="link px-6 py-2 mb-8">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>
      <div className="flex gap-24 flex-col lg:flex-row lg:items-center">
        <div className="w-full max-w-lg h-80 bg-muted animate-pulse rounded-sm"></div>
        <div className="space-y-6">
          <div className="h-8 bg-muted animate-pulse rounded w-64"></div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {Array.from({ length: 5 }, (_, i) => (
                <div
                  key={i}
                  className="h-4 bg-muted animate-pulse rounded w-40"
                ></div>
              ))}
            </div>
            <div className="space-y-4">
              {Array.from({ length: 3 }, (_, i) => (
                <div
                  key={i}
                  className="h-4 bg-muted animate-pulse rounded w-36"
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );

  // error state component
  const ErrorState = () => (
    <main>
      <Link to="/" className="link mb-8 px-6 py-2">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>
      <div className="text-center max-w-md mx-auto">
        <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2">
          Something went wrong
        </h1>
        <p className="text-muted-foreground mb-6">{error}</p>

        <div className="space-y-3">
          <div className="flex gap-3 justify-center">
            <Link to="/" className="link px-4 py-2">
              <Home className="h-4 w-4" />
              Go Home
            </Link>
            <button
              onClick={() => window.location.reload()}
              className="link px-4 py-2"
            >
              Try Again
            </button>
          </div>

          <p className="text-sm text-muted-foreground">
            Or{" "}
            <Link to="/" className="text-foreground hover:underline">
              <Search className="h-3 w-3 inline mr-1" />
              search for another country
            </Link>
          </p>
        </div>
      </div>
    </main>
  );

  // Image error component
  const ImageError = () => (
    <div className="w-full max-w-lg h-80 bg-muted rounded-sm shadow-sm self-center flex items-center justify-center">
      <div className="text-center">
        <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
        <p className="text-muted-foreground text-sm">Flag image unavailable</p>
      </div>
    </div>
  );

  if (isLoading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState />;
  }

  if (!country) {
    return <ErrorState />;
  }

  return (
    <main>
      <Link to="/" className="link px-6 py-2 mb-8">
        <ArrowLeft className="h-4 w-4 " />
        Back
      </Link>

      <div className="flex gap-24 flex-col lg:flex-row lg:items-center ">
        {imageError ? (
          <ImageError />
        ) : (
          <img
            src={country.flags.svg}
            alt={`Flag of ${country.name}`}
            className="w-full max-w-lg rounded-sm shadow-sm self-center"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        )}

        <div>
          <h1 className="text-3xl font-bold text-foreground mb-6">
            {country.name}
          </h1>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <p className="text-foreground">
                <span className="font-semibold">Native Name:</span>{" "}
                {country.nativeName}
              </p>
              <p className="text-foreground">
                <span className="font-semibold">Population:</span>{" "}
                {country.population.toLocaleString()}
              </p>
              <p className="text-foreground">
                <span className="font-semibold">Region:</span> {country.region}
              </p>
              {country.subregion && (
                <p className="text-foreground">
                  <span className="font-semibold">Sub Region:</span>{" "}
                  {country.subregion}
                </p>
              )}
              <p className="text-foreground">
                <span className="font-semibold">Capital:</span>{" "}
                {country.capital}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-foreground">
                <span className="font-semibold">Top Level Domain:</span>{" "}
                {country.topLevelDomain?.join(", ")}
              </p>
              {country.currencies && (
                <p className="text-foreground">
                  <span className="font-semibold">Currencies:</span>{" "}
                  {country.currencies?.map((c) => c.name).join(", ")}
                </p>
              )}
              <p className="text-foreground">
                <span className="font-semibold">Languages:</span>{" "}
                {country.languages?.map((l) => l.name).join(", ")}
              </p>
            </div>
          </div>

          {country.borders && country.borders.length > 0 && (
            <div className="mt-8">
              <h3 className="font-semibold text-foreground mb-4">
                Border Countries:
              </h3>
              <div className="flex flex-wrap gap-2">
                {country.borders.map((borderCode) => {
                  const borderCountry = countries.find(
                    (c) => c.alpha3Code === borderCode
                  );

                  if (!borderCountry) return null;

                  return (
                    <Link
                      key={borderCode}
                      to={`/details?code=${borderCountry.alpha3Code}`}
                      className="px-4 py-1 link"
                    >
                      {borderCountry.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Details;
