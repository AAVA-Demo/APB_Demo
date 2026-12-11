(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', 'DashboardService', 'DataRefreshService', 'AuthService', 'CreditCardDataService', function($scope, DashboardService, DataRefreshService, AuthService, CreditCardDataService) {
      var vm = this;
      vm.kpi = {};
      vm.cards = [];
      vm.loading = true;
      function init() {
        var token = AuthService.validateSession();
        var userId = AuthService.getUserId();
        DashboardService.getKPIData(userId).then(function(kpi) {
          vm.kpi = kpi;
          vm.loading = false;
        });
        CreditCardDataService.getAllCards(userId).then(function(cards) {
          vm.cards = cards;
        });
        DataRefreshService.startAutoRefresh(userId, function(kpi) {
          $scope.$apply(function() {
            vm.kpi = kpi;
          });
        });
      }
      $scope.$on('$destroy', function() {
        DataRefreshService.stopAutoRefresh();
      });
      init();
    }]);
})();