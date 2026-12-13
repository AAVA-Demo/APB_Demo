(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', '$rootScope', 'KPIAggregationFactory', function($scope, $interval, $rootScope, KPIAggregationFactory) {
      const vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      let refreshInterval;
      const loadKPIs = () => {
        KPIAggregationFactory.aggregateKPIs($rootScope.userId)
          .then(kpis => {
            vm.kpis = kpis;
            vm.loading = false;
          })
          .catch(err => {
            vm.error = 'Failed to load dashboard KPIs';
            vm.loading = false;
            console.error(err);
          });
      };
      loadKPIs();
      refreshInterval = $interval(() => {
        loadKPIs();
      }, 10000);
      $scope.$on('$destroy', () => {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      vm.formatCurrency = (amount) => {
        return '₹' + (amount || 0).toLocaleString('en-IN');
      };
    }]);
})();