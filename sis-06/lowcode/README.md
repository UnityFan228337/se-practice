# SeatDesk low-code configuration

This implementation uses Google Sheets on a free Google account. A live workbook could not be
created or exported from this environment, so the configuration evidence is a CSV export and a
rule table. The actual formulas are: name trim and length check with `=LEN(TRIM(A2))`,
whole-number check with `=AND(ISNUMBER(B2),MOD(B2,1)=0)`, range check with
`=AND(B2>=1,B2<=4)`, and duplicate detection with `=COUNTIFS($A$2:A2,A2,$B$2:B2,B2)>1`.
The CSV is representative configuration data, while the live formula workbook remains unrun here.
