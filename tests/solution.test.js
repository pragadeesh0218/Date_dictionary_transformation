const solution = require('../src/solution');
const TEST_CASES = require('./testCases');

describe('Date Dictionary Transformation Solution', () => {
    
    test('Basic aggregation functionality', () => {
        const result = solution(TEST_CASES.basicAggregation.input);
        expect(result).toEqual(TEST_CASES.basicAggregation.expected);
    });
    
    test('Missing day interpolation', () => {
        const result = solution(TEST_CASES.missingDayInterpolation.input);
        expect(result).toEqual(TEST_CASES.missingDayInterpolation.expected);
    });
    
    test('Single day input handling', () => {
        const result = solution(TEST_CASES.singleDay.input);
        expect(result).toEqual(TEST_CASES.singleDay.expected);
    });
    
    test('Empty input handling', () => {
        const result = solution({});
        const expected = {
            'Mon': 0, 'Tue': 0, 'Wed': 0, 'Thu': 0,
            'Fri': 0, 'Sat': 0, 'Sun': 0
        };
        expect(result).toEqual(expected);
    });
    
    test('Negative values handling', () => {
        const input = {
            '2020-01-01': -5, 
            '2020-01-02': -10  
        };
        const result = solution(input);
        expect(result.Wed).toBe(-5);
        expect(result.Thu).toBe(-10);
    });
    
});