(function() {
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController', ['$scope', 'AnalyticsDataService', function($scope, AnalyticsDataService) {
const vm = this;
vm.analyticsData = null;
vm.loading = true;
vm.error = null;
vm.monthlyTrendConfig = null;
vm.categoryBreakdownConfig = null;
const init = function() {
AnalyticsDataService.getSpendingAnalytics().then(function(data) {
vm.analyticsData = data;
vm.monthlyTrendConfig = {
type: 'line',
data: {
labels: data.monthlyTrends.map(t => t.month),
datasets: [{
label: 'Monthly Spend',
data: data.monthlyTrends.map(t => t.totalSpend),
borderColor: 'rgb(75, 192, 192)',
backgroundColor: 'rgba(75, 192, 192, 0.2)',
tension: 0.1
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
scales: {
y: {beginAtZero: true}
}
}
};
vm.categoryBreakdownConfig = {
type: 'pie',
data: {
labels: data.categoryBreakdown.map(c => c.category),
datasets: [{
data: data.categoryBreakdown.map(c => c.amount),
backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options: {
responsive: true,
maintainAspectRatio: false
}
};
vm.loading = false;
$scope.$apply();
}).catch(function(err) {
vm.error = 'Failed to load analytics data. Please try again.';
vm.loading = false;
$scope.$apply();
});
};
init();
}]);
})();