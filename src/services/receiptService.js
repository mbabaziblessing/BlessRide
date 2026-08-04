export function generateReceipt(ride) {
  const fare = Number(ride.fare);

  const commission = Math.round(fare * 0.15);

  const driverEarnings = fare - commission;

  return {
    receiptNumber:
      "BR-" +
      Date.now(),

    tripId: ride.id,

    passenger: ride.passenger_name || "Passenger",

    driver: ride.driver_name,

    phone: ride.driver_phone,

    vehicle: ride.vehicle_type,

    plate: ride.plate_number,

    pickup: ride.pickup_name,

    destination: ride.destination_name,

    distance: ride.distance,

    duration: ride.duration,

    paymentMethod:
      ride.payment_method,

    fare,

    commission,

    driverEarnings,

    date:
      new Date().toLocaleString(),
  };
}