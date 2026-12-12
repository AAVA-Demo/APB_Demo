(function() {
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
var vm = this;
vm.loading = true;
vm.error = null;
vm.categoryChartData = null;
vm.monthlyChartData = null;
vm.cardWiseChartData = null;
vm.totalSpend = 0;
vm.topCategory = 'N/A';
vm.refresh = function() {
vm.loading = true;
vm.error = null;
AnalyticsService.clearCache();
loadAnalytics();
};
function loadAnalytics() {
AnalyticsService.getSpendingAnalytics().then(function(data) {
vm.totalSpend = data.totalSpend;
vm.topCategory = data.topCategory;
vm.categoryChartData = {
labels: data.categorySpending.map(function(c) { return c.category; }),
datasets: [{
label: 'Category Spending',
data: data.categorySpending.map(function(c) { return c.amount; }),
backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
};
vm.monthlyChartData = {
labels: data.monthlyTrends.map(function(m) { return m.month + ' ' + m.year; }),
datasets: [{
label: 'Monthly Spend',
data: data.monthlyTrends.map(function(m) { return m.totalSpend; }),
borderColor: '#36A2EB',
backgroundColor: 'rgba(54, 162, 235, 0.2)',
fill: true
}]
};
vm.cardWiseChartData = {
labels: data.cardWiseSpending.map(function(c) { return c.cardName; }),
datasets: [{
label: 'Card-wise Spend',
data: data.cardWiseSpending.map(function(c) { return c.totalSpend; }),
backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF']
}]
};
vm.loading = false;
$scope.$apply();
}, function(error) {
vm.error = 'Failed to load analytics data. Please try again.';
vm.loading = false;
$scope.$apply();
});
}
loadAnalytics();
}]);
})();