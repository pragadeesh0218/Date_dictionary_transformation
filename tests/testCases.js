const TEST_CASES = {
    basicAggregation: {
        input: {
            '2020-01-01': 4,  
            '2020-01-02': 4,
            '2020-01-03': 6,  
            '2020-01-04': 8, 
            '2020-01-05': 2,  
            '2020-01-06': -6, 
            '2020-01-07': 2,  
            '2020-01-08': -2  
        },
        expected: {
            'Mon': -6,
            'Tue': 2,
            'Wed': 2,  
            'Thu': 4,
            'Fri': 6,
            'Sat': 8,
            'Sun': 2
        },
        description: "Basic aggregation with multiple values for same weekday"
    },
    
    missingDayInterpolation: {
        input: {
            '2020-01-01': 6,  
            '2020-01-04': 12, 
            '2020-01-05': 14, 
            '2020-01-06': 2,  
            '2020-01-07': 4   
        },
        expected: {
            'Mon': 2,
            'Tue': 4,
            'Wed': 6,
            'Thu': 9,   
            'Fri': 11,  
            'Sat': 12,
            'Sun': 14
        },
        description: "Missing days filled with interpolated values"
    },
    
    singleDay: {
        input: {
            '2020-01-01': 10  
        },
        expected: {
            'Mon': 0,
            'Tue': 0,
            'Wed': 10,
            'Thu': 0,
            'Fri': 0,
            'Sat': 0,
            'Sun': 0
        },
        description: "Single day input - no interpolation possible"
    }
};

module.exports = TEST_CASES;