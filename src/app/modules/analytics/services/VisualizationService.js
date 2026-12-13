(function() {
'use strict';
angular.module('creditCardApp')
.service('VisualizationService', ['CategorizationService', function(CategorizationService) {
var self = this;
var categoryColors = {
'Food & Dining': '#FF6384',
'Fuel': '#36A2EB',
'Shopping': '#FFCE56',
'Travel': '#4BC0C0',
'Entertainment': '#9966FF',
'Utilities': '#FF9F40',
'Healthcare': '#FF6384',
'Education': '#C9CBCF',
'Miscellaneous': '#4BC0C0'
};
self.transformToChartData = function(categorySpendArray) {
var labels = [];
var data = [];
var colors = [];
angular.forEach(categorySpendArray, function(item) {
labels.push(item.category);
data.push(item.totalSpend);
colors.push(categoryColors[item.category] || '#CCCCCC');
});
return {
labels: labels,
data: [data],
series: ['Spending by Category'],
colors: [colors],
options: {
responsive: true,
maintainAspectRatio: false,
legend: { display: true, position: 'bottom' },
title: { display: true, text: 'Category-wise Spending' }
}
};
};
self.transformToTrendChartData = function(categorySpendArray) {
var monthsSet = new Set();
angular.forEach(categorySpendArray, function(item) {
angular.forEach(item.monthlyBreakdown, function(monthData) {
monthsSet.add(monthData.month);
});
});
var months = Array.from(monthsSet).sort();
var datasets = [];
angular.forEach(categorySpendArray, function(item) {
var monthlyData = [];
angular.forEach(months, function(month) {
var found = item.monthlyBreakdown.find(function(m) { return m.month === month; });
monthlyData.push(found ? found.amount : 0);
});
datasets.push(monthlyData);
});
var categories = categorySpendArray.map(function(item) { return item.category; });
return {
labels: months,
data: datasets,
series: categories,
options: {
responsive: true,
maintainAspectRatio: false,
legend: { display: true, position: 'bottom' },
title: { display: true, text: 'Monthly Spend Trends by Category' }
}
};
};
}]);
})();