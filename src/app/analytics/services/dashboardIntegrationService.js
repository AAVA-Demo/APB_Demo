(function() {
  'use strict';
  angular.module('analytics.module')
    .service('dashboardIntegrationService', ['$http', '$q', function($http, $q) {
      this.getSpendingSummary = function(userId) {
        return $http.get(`/api/dashboard/spending-summary?userId=${userId}`)
          .then(response => response.data)
          .catch(error => {
            console.error('Error fetching spending summary:', error);
            return $q.reject(error);
          });
      };
    }]);
})();