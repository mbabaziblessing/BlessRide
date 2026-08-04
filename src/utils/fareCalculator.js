// src/utils/fareCalculator.js

// Base fare charged when the ride starts
const BASE_FARES = {
  boda: 2500,
  taxi: 5000,
  xl: 9000,
  delivery: 3000,
};

// Cost charged per kilometer
const PER_KM = {
  boda: 700,
  taxi: 1200,
  xl: 1800,
  delivery: 900,
};

// Minimum fare allowed
const MINIMUM_FARE = {
  boda: 2500,
  taxi: 5000,
  xl: 9000,
  delivery: 3000,
};

/**
 * Calculate ride fare
 * @param {string} rideType
 * @param {number} distanceKm
 * @returns {number}
 */
export function calculateFare(
  rideType = "boda",
  distanceKm = 0
) {
  const distance = Number(distanceKm) || 0;

  const base =
    BASE_FARES[rideType] ??
    BASE_FARES.boda;

  const perKm =
    PER_KM[rideType] ??
    PER_KM.boda;

  const minimum =
    MINIMUM_FARE[rideType] ??
    MINIMUM_FARE.boda;

  const fare = base + distance * perKm;

  return Math.max(
    minimum,
    Math.round(fare)
  );
}

/**
 * Format fare for display
 * Example:
 * UGX 8,500
 */
export function formatFare(amount) {
  return `UGX ${Number(amount || 0).toLocaleString()}`;
}

/**
 * Get fare breakdown
 */
export function getFareBreakdown(
  rideType = "boda",
  distanceKm = 0
) {
  const distance = Number(distanceKm) || 0;

  const base =
    BASE_FARES[rideType] ??
    BASE_FARES.boda;

  const perKm =
    PER_KM[rideType] ??
    PER_KM.boda;

  const total = calculateFare(
    rideType,
    distance
  );

  return {
    rideType,
    baseFare: base,
    perKm,
    distanceKm: distance,
    totalFare: total,
  };
}