import { useEffect } from "react";
import { DecemberSpecials } from "../components/DecemberSpecials";
import { Memberships } from "../components/Memberships";
import { PROMO_MONTH } from "../data/promotions";

export function SpecialsPage() {
  useEffect(() => {
    const prev = document.title;
    document.title = `${PROMO_MONTH} Specials | The Salt Ranch Med Spa`;
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <main>
      <DecemberSpecials asPage />
      <Memberships />
    </main>
  );
}
