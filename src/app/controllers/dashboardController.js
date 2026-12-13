(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('DashboardController', ['$scope', '$interval', 'AuthService', 'CreditCardService', 'DataAggregationFactory', function($scope, $interval, AuthService, CreditCardService, DataAggregationFactory) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      var refreshInterval;
      function init() {
        AuthService.validateSession()
          .then(function(user) {
            vm.currentUser = user;
            return loadDashboardData();
          })
          .catch(function(err) {
            vm.error = 'Authentication failed';
            vm.loading = false;
          });
        refreshInterval = $interval(function() {
          loadDashboardData();
        }, 45000);
      }
      function loadDashboardData() {
        return CreditCardService.getAllCardSummaries(vm.currentUser ? vm.currentUser.userId : 'user123')
          .then(function(cardSummaries) {
            vm.kpis = DataAggregationFactory.aggregateKPIs(cardSummaries);
            vm.loading = false;
          })
          .catch(function(err) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      init();
    }]);
})();