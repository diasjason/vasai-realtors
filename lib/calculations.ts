export function emi(principal: number, annualRate: number, months: number) { if (!Number.isFinite(principal) || !Number.isFinite(annualRate) || !Number.isFinite(months) || principal < 0 || annualRate < 0 || months <= 0)
    return 0; const r = annualRate / 1200; return r === 0 ? principal / months : principal * r / (1 - Math.pow(1 + r, -months)); }
export function eligibleLoan(income: number, existing: number, ratio: number, annualRate: number, months: number) { const amount = Math.max(0, income * ratio / 100 - existing); return emi(1, annualRate, months) > 0 ? amount / emi(1, annualRate, months) : 0; }
export function rentalYield(rent: number, price: number) { return price > 0 ? rent * 12 / price * 100 : 0; }
