(function() {
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController', AnalyticsController);
AnalyticsController.$inject = ['$scope', 'TransactionDataService', 'AnalyticsCalculationService', 'AuthService'];
function AnalyticsController($scope, TransactionDataService, AnalyticsCalculationService, AuthService) {
var vm = this;
vm.analyticsData = null;
vm.loading = true;
vm.selectedCategory = null;
vm.selectCategory = selectCategory;
vm.$onInit = init;
init();
function init() {
vm.loading = true;
var userId = AuthService.getUserId();
TransactionDataService.getTransactions(userId, 'January').then(function(transactions) {
vm.analyticsData = AnalyticsCalculationService.calculateCategorySpending(transactions);
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.loading = false;
$scope.$apply();
});
}
function selectCategory(category) {
vm.selectedCategory = category;
}
}
})();