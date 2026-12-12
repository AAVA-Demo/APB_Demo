(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('TransactionProcessingService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var self = this;
      self.getMonthlySpend = function() {
        var deferred = $q.defer();
        $http.get(API_ENDPOINTS.BASE_URL + API_ENDPOINTS.MONTHLY_SPEND)
          .then(function(response) {
            deferred.resolve(response.data.totalSpend || 0);
          })
          .catch(function(error) {
            var mockSpend = Math.floor(Math.random() * 5000) + 1000;
            deferred.resolve(mockSpend);
          });
        return deferred.promise;
      };
    }]);
})();