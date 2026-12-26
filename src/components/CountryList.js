import CountryCard from "./CountryCard";

function CountryList({ countries }) {
  return (
    <div className="country-grid">
      {countries.map((country) => (
        <CountryCard
          key={country.name}
          country={country}
        />
      ))}
    </div>
  );
}

export default CountryList;