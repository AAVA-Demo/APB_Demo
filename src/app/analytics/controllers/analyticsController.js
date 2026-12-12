(function() {
'use strict';
angular.module('analytics').controller('analyticsController', ['$scope', 'analyticsService', function($scope, analyticsService) {
var vm = this;
vm.analytics = null;
vm.loading = true;
vm.error = null;
vm.dateRange = {
startDate: null,
endDate: null
};
vm.categoryChartData = null;
vm.monthlyTrendChartData = null;
vm.cardWiseChartData = null;
function loadAnalytics() {
vm.loading = true;
var userId = 'user123';
analyticsService.getSpendingAnalytics(userId, vm.dateRange).then(function(data) {
vm.analytics = data;
prepareCharts();
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load analytics data. Please try again.';
vm.loading = false;
console.error('Analytics error:', error);
$scope.$apply();
});
}
function prepareCharts() {
if (!vm.analytics) return;
var categoryLabels = [];
var categoryAmounts = [];
var categoryColors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
vm.analytics.categorySpending.forEach(function(cat) {
if (cat.amount > 0) {
categoryLabels.push(cat.category);
categoryAmounts.push(cat.amount);
}
});
vm.categoryChartData = {
labels: categoryLabels,
datasets: [{
label: 'Spending by Category',
data: categoryAmounts,
backgroundColor: categoryColors
}]
};
var monthLabels = [];
var monthAmounts = [];
vm.analytics.monthlyTrends.forEach(function(trend) {
monthLabels.push(trend.month);
monthAmounts.push(trend.totalSpend);
});
vm.monthlyTrendChartData = {
labels: monthLabels,
datasets: [{
label: 'Monthly Spending',
data: monthAmounts,
backgroundColor: '#36A2EB',
borderColor: '#36A2EB',
fill: false
}]
};
var cardLabels = [];
var cardAmounts = [];
vm.analytics.cardWiseSpending.forEach(function(card) {
cardLabels.push(card.cardName);
cardAmounts.push(card.totalSpend);
});
vm.cardWiseChartData = {
labels: cardLabels,
datasets: [{
label: 'Card-wise Spending',
data: cardAmounts,
backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0']
}]
};
}
vm.applyDateFilter = function() {
loadAnalytics();
};
loadAnalytics();
}]);
})();