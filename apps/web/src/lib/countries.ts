// Countries patients can register from. Order matters: our target markets come first.
// `dial` is shown next to the phone field.
export type AuthCountry = { name: string; iso: string; dial: string };

export const AUTH_COUNTRIES: AuthCountry[] = [
  { name: "United States", iso: "US", dial: "+1" },
  { name: "United Kingdom", iso: "GB", dial: "+44" },
  { name: "Canada", iso: "CA", dial: "+1" },
  { name: "Australia", iso: "AU", dial: "+61" },
  { name: "Ireland", iso: "IE", dial: "+353" },
  { name: "Germany", iso: "DE", dial: "+49" },
  { name: "United Arab Emirates", iso: "AE", dial: "+971" },
  { name: "Oman", iso: "OM", dial: "+968" },
  { name: "Iraq", iso: "IQ", dial: "+964" },
  { name: "Yemen", iso: "YE", dial: "+967" },
  { name: "Uzbekistan", iso: "UZ", dial: "+998" },
  { name: "Turkmenistan", iso: "TM", dial: "+993" },
  { name: "Bangladesh", iso: "BD", dial: "+880" },
  { name: "Nepal", iso: "NP", dial: "+977" },
  { name: "Sri Lanka", iso: "LK", dial: "+94" },
  { name: "Maldives", iso: "MV", dial: "+960" },
  { name: "Kenya", iso: "KE", dial: "+254" },
  { name: "Tanzania", iso: "TZ", dial: "+255" },
  { name: "Ethiopia", iso: "ET", dial: "+251" },
  { name: "Somalia", iso: "SO", dial: "+252" },
  { name: "Nigeria", iso: "NG", dial: "+234" },
];

export const countryByName = (n: string) => AUTH_COUNTRIES.find((c) => c.name === n);
export const countryByIso = (i: string) => AUTH_COUNTRIES.find((c) => c.iso === i);
