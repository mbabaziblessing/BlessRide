import { supabase } from "../lib/supabase";

const COMMISSION_RATE = 0.15;

export async function processTripPayment(ride) {
  const fare = Number(ride.fare);

  const commission = Math.round(
    fare * COMMISSION_RATE
  );

  const driverEarnings =
    fare - commission;

  // Save payment summary
  await supabase
    .from("ride_requests")
    .update({
      commission,
      driver_earnings: driverEarnings,
      payment_status: "paid",
    })
    .eq("id", ride.id);

  // Update driver's wallet
  const { data: driver } = await supabase
    .from("drivers")
    .select("wallet_balance")
    .eq("id", ride.driver_id)
    .single();

  if (driver) {
    await supabase
      .from("drivers")
      .update({
        wallet_balance:
          Number(driver.wallet_balance || 0) +
          driverEarnings,
      })
      .eq("id", ride.driver_id);
  }

  return {
    fare,
    commission,
    driverEarnings,
  };
}