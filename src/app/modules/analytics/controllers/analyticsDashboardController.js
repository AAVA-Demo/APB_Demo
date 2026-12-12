(function() {
'use strict';
angular.module('analyticsModule').controller('AnalyticsDashboardController', ['$scope', 'TransactionDataService', 'SpendingAnalyticsService', function($scope, TransactionDataService, SpendingAnalyticsService) {
var vm = this;
vm.isLoading = true;
vm.errorMessage = null;
vm.analyticsSummary = {};
vm.monthlyTrendChartConfig = {};
vm.categoryChartConfig = {};
vm.cardWiseChartConfig = {};
vm.loadAnalytics = function() {
vm.isLoading = true;
vm.errorMessage = null;
var endDate = new Date();
var startDate = new Date();
startDate.setMonth(startDate.getMonth() - 12);
TransactionDataService.getTransactions(startDate, endDate).then(function(transactions) {
vm.analyticsSummary = SpendingAnalyticsService.aggregateSpendingData(transactions);
vm.prepareCharts();
vm.isLoading = false;
}).catch(function(error) {
vm.errorMessage = 'Failed to load analytics data. Please try again.';
vm.isLoading = false;
});
};
vm.prepareCharts = function() {
vm.monthlyTrendChartConfig = {
type: 'line',
data: {
labels: vm.analyticsSummary.monthlyTrends.map(function(m) { return m.month; }),
datasets: [{
label: 'Monthly Spend',
data: vm.analyticsSummary.monthlyTrends.map(function(m) { return m.totalSpend; }),
borderColor: '#3498db',
backgroundColor: 'rgba(52, 152, 219, 0.2)',
tension: 0.4
}]
},
options: {responsive: true, plugins: {legend: {display: true}, title: {display: true, text: 'Monthly Spending Trends'}}}
};
vm.categoryChartConfig = {
type: 'pie',
data: {
labels: vm.analyticsSummary.categoryBreakdown.map(function(c) { return c.category; }),
datasets: [{
data: vm.analyticsSummary.categoryBreakdown.map(function(c) { return c.amount; }),
backgroundColor: ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22', '#34495e', '#95a5a6']
}]
},
options: {responsive: true, plugins: {legend: {position: 'right'}, title: {display: true, text: 'Category-wise Spending'}}}
};
vm.cardWiseChartConfig = {
type: 'bar',
data: {
labels: vm.analyticsSummary.cardWiseSpend.map(function(c) { return c.cardName; }),
datasets: [{
label: 'Card-wise Spend',
data: vm.analyticsSummary.cardWiseSpend.map(function(c) { return c.totalSpend; }),
backgroundColor: '#2ecc71'
}]
},
options: {responsive: true, plugins: {legend: {display: false}, title: {display: true, text: 'Card-wise Spending Comparison'}}}
};
};
vm.loadAnalytics();
}]);
})();