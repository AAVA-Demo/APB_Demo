(function() {
  'use strict';
  angular.module('creditCardApp').service('DataRefreshService', ['$interval', '$rootScope', 'CreditCardDataFactory', DataRefreshService]);
  function DataRefreshService($interval, $rootScope, CreditCardDataFactory) {
    var vm = this;
    var refreshInterval = null;
    vm.startPolling = function() {
      if (refreshInterval) return;
      refreshInterval = $interval(function() {
        CreditCardDataFactory.getCards().then(function(cards) {
          $rootScope.$broadcast('data:refreshed', cards);
        });
      }, 30000);
    };
    vm.stopPolling = function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
        refreshInterval = null;
      }
    };
  }
})();