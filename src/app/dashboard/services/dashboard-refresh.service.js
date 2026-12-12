(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('DashboardRefreshService', ['AggregationService', '$rootScope', '$cacheFactory', function(AggregationService, $rootScope, $cacheFactory) {
      const self = this;
      self.refresh = function() {
        const cache = $cacheFactory.get('$http');
        if (cache) {
          cache.removeAll();
        }
        $rootScope.$broadcast('dashboard:refresh');
      };
    }]);
})();