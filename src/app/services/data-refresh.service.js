(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataRefreshService', DataRefreshService);
  DataRefreshService.$inject = ['$interval', '$rootScope', 'CardDataFactory'];
  function DataRefreshService($interval, $rootScope, CardDataFactory) {
    var vm = this;
    var pollingInterval = null;
    var intervalTime = 30000;
    vm.startPolling = startPolling;
    vm.stopPolling = stopPolling;
    function startPolling() {
      if (pollingInterval) {
        return;
      }
      pollingInterval = $interval(function() {
        CardDataFactory.refreshCards()
          .then(function(cards) {
            $rootScope.$broadcast('data.updated', cards);
          })
          .catch(function(error) {
            console.error('Error refreshing cards:', error);
          });
      }, intervalTime);
    }
    function stopPolling() {
      if (pollingInterval) {
        $interval.cancel(pollingInterval);
        pollingInterval = null;
      }
    }
  }
})();