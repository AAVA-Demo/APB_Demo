(function() {
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController', ['DataAggregationService', '$scope', AnalyticsController]);
function AnalyticsController(DataAggregationService, $scope) {
var vm = this;
vm.analytics = null;
vm.loading = true;
vm.error = null;
vm.monthlyTrendChart = null;
vm.cardWiseChart = null;
vm.categoryWiseChart = null;
vm.init = function() {
vm.loadAnalytics();
};
vm.loadAnalytics = function() {
vm.loading = true;
vm.error = null;
DataAggregationService.getSpendAnalytics().then(function(data) {
vm.analytics = data;
vm.prepareCharts();
vm.loading = false;
}).catch(function(error) {
vm.error = 'Failed to load analytics. Please try again.';
vm.loading = false;
});
};
vm.prepareCharts = function() {
if (!vm.analytics) return;
vm.monthlyTrendChart = {
labels: vm.analytics.monthlyTrends.map(function(m) { return m.month; }),
datasets: [{
label: 'Monthly Spend',
data: vm.analytics.monthlyTrends.map(function(m) { return m.totalSpend; }),
backgroundColor: 'rgba(54, 162, 235, 0.6)',
borderColor: 'rgba(54, 162, 235, 1)',
borderWidth: 1
}]
};
vm.cardWiseChart = {
labels: vm.analytics.cardWiseSpend.map(function(c) { return c.cardName; }),
datasets: [{
label: 'Card-Wise Spend',
data: vm.analytics.cardWiseSpend.map(function(c) { return c.totalSpend; }),
backgroundColor: ['rgba(255, 99, 132, 0.6)', 'rgba(75, 192, 192, 0.6)', 'rgba(255, 206, 86, 0.6)'],
borderColor: ['rgba(255, 99, 132, 1)', 'rgba(75, 192, 192, 1)', 'rgba(255, 206, 86, 1)'],
borderWidth: 1
}]
};
vm.categoryWiseChart = {
labels: vm.analytics.categoryWiseSpend.map(function(c) { return c.category; }),
datasets: [{
label: 'Category-Wise Spend',
data: vm.analytics.categoryWiseSpend.map(function(c) { return c.amount; }),
backgroundColor: [
'rgba(255, 99, 132, 0.6)',
'rgba(54, 162, 235, 0.6)',
'rgba(255, 206, 86, 0.6)',
'rgba(75, 192, 192, 0.6)',
'rgba(153, 102, 255, 0.6)',
'rgba(255, 159, 64, 0.6)',
'rgba(199, 199, 199, 0.6)',
'rgba(83, 102, 255, 0.6)',
'rgba(255, 99, 255, 0.6)'
],
borderWidth: 1
}]
};
};
vm.init();
}
})();