Date Dictionary Transformation

Problem Description:
Transform a dictionary of date–value pairs into weekday-based aggregations, with optional interpolation for missing weekdays.

Input Format:
Keys: Date strings in YYYY-MM-DD format
Values: Integer values (can be negative)

Output Format:
Keys: Weekday names (Mon–Sun)
Values: Aggregated integer values

Key Features
Convert dates to weekday names.
Aggregate multiple values for the same weekday.
Fill missing weekdays using nearest neighbor averages (if at least two days have data).
Handle edge cases: empty input, single day, negative values.

Algorithm Overview
Date Parsing: Convert date string to weekday index and name.
Aggregation: Sum values per weekday.
Interpolation: For missing weekdays, compute Math.round((prev + next) / 2).

Example:
Input:
{
    '2020-01-01': 6,
    '2020-01-04': 12,
    '2020-01-05': 14,
    '2020-01-06': 2,
    '2020-01-07': 4
}


Output:

{ Mon: 2, Tue: 4, Wed: 6, Thu: 9, Fri: 11, Sat: 12, Sun: 14 }

Complexity:
Time: O(n)
Space: O(1) (fixed weekday storage)

Usage:
const solution = require('./src/solution');
console.log(solution({ '2020-01-01': 10, '2020-01-02': 20 }));

Testing:
Covers basic aggregation, interpolation, single-day, empty input, and negative values.
Test coverage exceeds 95%.

Author
pragadeeshwaran O
GitHub:pragadeesh0218