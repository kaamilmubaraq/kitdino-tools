# invoice

The data model and maths of an invoice. It draws nothing: the page shows it and a PDF renderer prints it.

- `Invoice`, `InvoiceLine`, `InvoiceParty`: plain data the UI edits and saves locally.
- `calculateInvoice`: line discounts, a fair invoice-wide discount (largest-remainder split), tax per rate, prices that include or exclude tax, shipping, amount paid, balance due.
- All money is whole **minor units** (cents, yen) so totals add up to the cent; the number of decimals comes from the currency (`Intl`).
- `formatMoney`, `nextInvoiceNumber`, `addDays`, `createEmptyInvoice`.
- No library.
