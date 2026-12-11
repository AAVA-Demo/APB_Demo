angular.module('app.analytics').controller('AnalyticsController', ['$scope', 'TransactionDataService', 'CategorizationFactory', function($scope, TransactionDataService, CategorizationFactory) {
  const vm = this;
  vm.categoryData = [];
  vm.trendData = [];
  vm.loading = true;

  TransactionDataService.getTransactions(null).then(transactions => {
    const result = CategorizationFactory.categorizeAndAggregate(transactions);
    vm.categoryData = result.categorySpends;
    vm.trendData = result.monthlyTrends;
    vm.loading = false;
  }).catch(() => {
    vm.loading = false;
  });
}]);