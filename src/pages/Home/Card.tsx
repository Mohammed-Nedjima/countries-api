import { type Country } from "@/pages/Home/CountriesGallery";
import { Link } from "react-router-dom";
import { memo } from "react";

const Card = memo(({ country }: { country: Country }) => {
  return (
    <Link
      to={`/details?code=${country.alpha3Code}`}
      className="bg-card shadow-xs rounded-sm overflow-hidden hover:shadow-sm hover:scale-101 transition-all duration-200 cursor-pointer"
    >
      <img
        src={country.flags.svg}
        alt={country.name}
        className="w-full h-44 object-cover"
      />
      <div className="p-6">
        <h2 className="text-xl font-extrabold mb-4">{country.name}</h2>
        <p>
          <span className="font-bold">Population:</span>{" "}
          {country.population?.toLocaleString() || "N/A"}
        </p>
        <p>
          <span className="font-bold">Region:</span> {country.region}
        </p>
        <p>
          <span className="font-bold">Capital:</span> {country.capital || "N/A"}
        </p>
      </div>
    </Link>
  );
});

Card.displayName = "Card";

export default Card;
