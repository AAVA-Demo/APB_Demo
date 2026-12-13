(function() {
  'use strict';
  angular.module('app.analytics')
    .service('DashboardKPIService', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
      var self = this;
      self.getKPIs = function(userId) {
        var deferred = $q.defer();
        var mockKPIs = {
          monthlySpend: 11500,
          totalCreditLimit: 45000,
          totalAvailableCredit: 33500,
          totalOutstandingAmount: 11500
        };
        deferred.resolve(mockKPIs);
        return deferred.promise;
      };
    }]);
})();