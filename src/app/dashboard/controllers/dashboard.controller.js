angular.module('app.dashboard').controller('DashboardController', ['$scope', '$interval', 'CreditCardDataService', 'DataAggregationFactory', function($scope, $interval, CreditCardDataService, DataAggregationFactory) {
  const vm = this;
  vm.dashboardKPIs = {};
  vm.loading = true;

  const loadDashboardData = () => {
    vm.loading = true;
    CreditCardDataService.getAllCards().then(cards => {
      vm.dashboardKPIs = DataAggregationFactory.aggregateKPIs(cards);
      vm.loading = false;
    }).catch(() => {
      vm.loading = false;
    });
  };

  loadDashboardData();
  const refreshInterval = $interval(loadDashboardData, 5 * 60 * 1000);

  $scope.$on('$destroy', () => {
    if (refreshInterval) $interval.cancel(refreshInterval);
  });
}]);