angular.module('analyticsModule').controller('CategoryAnalyticsController', ['CategoryAnalyticsService', '$scope', function(CategoryAnalyticsService, $scope) {
const vm = this;
vm.categoryData = [];
vm.chartData = null;
vm.loading = true;
vm.error = null;
vm.dateFilter = {
startDate: null,
endDate: null
};
vm.selectedCategory = null;
function loadCategoryData() {
vm.loading = true;
CategoryAnalyticsService.getCategorySpending(vm.dateFilter.startDate, vm.dateFilter.endDate).then(function(data) {
vm.categoryData = data;
vm.chartData = {
labels: data.map(function(item) { return item.category; }),
datasets: [{
label: 'Spending by Category',
data: data.map(function(item) { return item.totalSpend; }),
backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'],
borderWidth: 1
}]
};
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load category analytics';
vm.loading = false;
$scope.$apply();
});
}
vm.applyDateFilter = function() {
loadCategoryData();
};
vm.drillDown = function(category) {
vm.selectedCategory = category;
const categoryDetail = vm.categoryData.find(function(item) {
return item.category === category;
});
if (categoryDetail) {
alert('Category: ' + category + '\nTotal Spend: ₹' + categoryDetail.totalSpend.toFixed(2) + '\nTransactions: ' + categoryDetail.transactionCount + '\nPercentage: ' + categoryDetail.percentageOfTotal.toFixed(2) + '%');
}
};
loadCategoryData();
}]);