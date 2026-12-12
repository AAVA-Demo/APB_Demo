angular.module('transactionAnalytics').controller('AnalyticsController', ['analyticsService', '$scope', function(analyticsService, $scope) {
const vm = this;
vm.categoryData = [];
vm.trendData = [];
vm.loading = true;
vm.error = null;
vm.selectedCategory = null;
vm.loadAnalytics = function(filters) {
vm.loading = true;
vm.error = null;
analyticsService.fetchTransactionAnalytics(filters).then(function(data) {
vm.categoryData = data.categoryData;
vm.trendData = data.trendData;
vm.loading = false;
$scope.$apply();
}, function(error) {
vm.error = 'Failed to load analytics data';
vm.loading = false;
$scope.$apply();
});
};
vm.filterByCategory = function(category) {
vm.selectedCategory = category;
vm.loadAnalytics({category: category});
};
vm.clearFilter = function() {
vm.selectedCategory = null;
vm.loadAnalytics();
};
vm.loadAnalytics();
}]);