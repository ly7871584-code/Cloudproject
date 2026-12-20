
export const CLOUD_CONFIG = {
  HOURS_PER_MONTH: 720,
  TARGET_UTILISATION: 0.70,

  IaaS: {
    small: {
      price: 4,
      capacity: 100,
    },
    medium: {
      price: 8,
      capacity: 200,
    },
    large: {
      price: 16,
      capacity: 400,
    },
  },

  RESERVED_DISCOUNT: 0.40,

  PAAS: {
    price: 6,
    capacity: 150,
  },

  SAAS_PRICE_PER_USER: 150,

  ON_PREMISE: {
    serverPrice: 240000,
    months: 36,
    monthlyUpkeep: 3000,
  },

  STORAGE_PRICE: 2,
  DATA_TRANSFER_PRICE: 5,
};
