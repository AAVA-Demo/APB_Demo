(function() {
'use strict';
angular.module('creditCard.analytics')
.controller('AnalyticsController', ['$scope', 'VisualizationService', function($scope, VisualizationService) {
var vm = this;
vm.categoryData = [];
vm.monthlyTrends = [];
vm.loading = true;
vm.error = null;
vm.activeView = 'category';
vm.loadCategoryData = function() {
vm.loading = true;
vm.error = null;
VisualizationService.getCategoryWiseSpending()
.then(function(data) {
vm.categoryData = data;
vm.loading = false;
})
.catch(function(error) {
vm.error = 'Failed to load category-wise spending data.';
vm.loading = false;
});
};
vm.loadMonthlyTrends = function() {
vm.loading = true;
vm.error = null;
vm.activeView = 'trends';
VisualizationService.getMonthlyTrends()
.then(function(data) {
vm.monthlyTrends = data;
vm.loading = false;
})
.catch(function(error) {
vm.error = 'Failed to load monthly spend trends.';
vm.loading = false;
});
};
vm.showCategoryView = function() {
vm.activeView = 'category';
vm.loadCategoryData();
};
vm.loadCategoryData();
}]);
})();