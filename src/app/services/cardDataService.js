(function() {
  'use strict';
  angular.module('kpiDashboardModule')
    .service('CardDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getCardBalances = function(userId) {
        var mockData = [
          { cardId: 'c1', balance: 15000, limit: 50000 },
          { cardId: 'c2', balance: 8000, limit: 30000 },
          { cardId: 'c3', balance: 28678.90, limit: 70000 }
        ];
        return $q.resolve(mockData);
      };
    }]);
})();