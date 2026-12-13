(function() {
  'use strict';
  angular.module('creditCardApp').factory('creditCardDataFactory', ['$http', '$q', 'authService', function($http, $q, authService) {
    const API_BASE = '/api';
    return {
      fetchCardSummary: function(userId) {
        const deferred = $q.defer();
        const mockData = {
          monthlySpend: 8450.75,
          totalCreditLimit: 50000,
          availableCredit: 32549.25,
          outstandingAmount: 17450.75
        };
        setTimeout(function() {
          deferred.resolve(mockData);
        }, 300);
        return deferred.promise;
      }
    };
  }]);
})();