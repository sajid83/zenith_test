# Solution Notes

## Assumptions

- The spec was slightly ambiguous about whether each filter allows selection of one value or several, so **Fine Date** and **Fine Type** accept one or more values.
- **Vehicle Registration** is a single free-text value and case-insensitive. No multiple value support because it does partial matches with vehicle registrations.

## Other notes

- Fixed a bug in the fines table on the website where the value under the Fine Date column was displayed in US date format - the code is now specifically showing it in UK format.
- There was a small mistake in a commit message where the commit contained both frontend and backend changes but the message mentioned (backend) only.