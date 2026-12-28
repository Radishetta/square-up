export function splitEqually(amountCents, peopleCount) {
  if (
    !Number.isInteger(amountCents) ||
    !Number.isInteger(peopleCount) ||
    amountCents < 0 ||
    peopleCount < 1
  ) {
    throw new Error("Introduce valid data.");
  }

  const totalSplit = [];
  const baseShare = Math.floor(amountCents / peopleCount);
  const remainder = amountCents % peopleCount;

  for (let i = 0; i < peopleCount; i++) {
    if (remainder > i) {
      totalSplit.push(baseShare + 1);
    } else {
      totalSplit.push(baseShare);
    }
  }

  return totalSplit;
}
