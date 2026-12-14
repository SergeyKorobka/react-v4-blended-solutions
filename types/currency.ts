export type ExchangeQuery = {
  amount: number;
  from: string;
  to: string;
};

export type ExchangeInfo = ExchangeQuery & {
  rate: number;
  result: number;
};

export type ConvertResponse = {
  query: ExchangeQuery;
  info: { rate: number };
  result: number;
};

export type Rates = Record<string, number>;

export type LatestRatesResponse = {
  base: string;
  rates: Rates;
};

export type Rate = {
  code: string;
  value: string;
};

export type GeocodeResponse = {
  results: {
    annotations: {
      currency: { iso_code: string };
    };
  }[];
};
