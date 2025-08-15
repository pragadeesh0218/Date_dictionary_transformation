function solution(dateValueDict) {
    const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyAggregation = initializeWeeklyResult();
    aggregateValuesByWeekday(dateValueDict, weeklyAggregation, WEEKDAY_NAMES);
    fillMissingDaysWithAverages(weeklyAggregation);
    return weeklyAggregation;
}

function initializeWeeklyResult() {
    return {
        'Mon': 0,
        'Tue': 0,
        'Wed': 0,
        'Thu': 0,
        'Fri': 0,
        'Sat': 0,
        'Sun': 0
    };
}

function aggregateValuesByWeekday(dateValueDict, result, dayNames) {
    for (const [dateString, value] of Object.entries(dateValueDict)) {
        const dateObject = new Date(dateString);
        const weekdayIndex = dateObject.getDay();
        const weekdayName = dayNames[weekdayIndex];
        result[weekdayName] += value;
    }
}

function fillMissingDaysWithAverages(weeklyData) {
    const ORDERED_WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const daysWithData = ORDERED_WEEKDAYS.filter(day => weeklyData[day] !== 0).length;
    if (daysWithData < 2) {
        return;
    }
    let hasChanges = true;
    while (hasChanges) {
        hasChanges = false;
        for (let currentIndex = 0; currentIndex < ORDERED_WEEKDAYS.length; currentIndex++) {
            const currentDay = ORDERED_WEEKDAYS[currentIndex];
            if (weeklyData[currentDay] !== 0) {
                continue;
            }
            const previousValue = findNearestPreviousValue(weeklyData, ORDERED_WEEKDAYS, currentIndex);
            const nextValue = findNearestNextValue(weeklyData, ORDERED_WEEKDAYS, currentIndex);
            if (previousValue !== null && nextValue !== null) {
                weeklyData[currentDay] = Math.round((previousValue + nextValue) / 2);
                hasChanges = true;
            }
        }
    }
}

function findNearestPreviousValue(weeklyData, orderedDays, currentIndex) {
    for (let offset = 1; offset <= 7; offset++) {
        const previousIndex = (currentIndex - offset + 7) % 7;
        const previousDay = orderedDays[previousIndex];
        if (weeklyData[previousDay] !== 0) {
            return weeklyData[previousDay];
        }
    }
    return null;
}

function findNearestNextValue(weeklyData, orderedDays, currentIndex) {
    for (let offset = 1; offset <= 7; offset++) {
        const nextIndex = (currentIndex + offset) % 7;
        const nextDay = orderedDays[nextIndex];
        if (weeklyData[nextDay] !== 0) {
            return weeklyData[nextDay];
        }
    }
    return null;
}

module.exports = solution;
