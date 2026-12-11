(function() {
  'use strict';
  angular.module('creditCardApp').controller('DashboardController', ['KPIService', 'AuthService', 'CardDataService', '$scope', '$interval', function(KPIService, AuthService, CardDataService, $scope, $interval) {
    var vm = this;
    vm.kpis = {};
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    var userId = AuthService.getUserId();
    function loadKPIs() {
      vm.loading = true;
      KPIService.calculateKPIs(userId).then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load KPIs. Please try again.';
        vm.loading = false;
      });
    }
    function loadCards() {
      CardDataService.fetchAllCards(userId).then(function(cards) {
        vm.cards = cards;
      }).catch(function(err) {
        vm.error = 'Failed to load cards.';
      });
    }
    loadKPIs();
    loadCards();
    var refreshInterval = $interval(function() {
      loadKPIs();
    }, 300000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();