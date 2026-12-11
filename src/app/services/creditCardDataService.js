(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('creditCardDataService', ['$http', '$q', 'API_CONFIG', 'authService', function($http, $q, API_CONFIG, authService) {
      var service = {
        getCardsSummary: getCardsSummary
      };
      return service;
      function getCardsSummary() {
        var deferred = $q.defer();
        var mockData = [
          {
            cardId: 'CC001',
            creditLimit: 50000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            currentMonthSpend: 8500
          },
          {
            cardId: 'CC002',
            creditLimit: 100000,
            availableCredit: 70000,
            outstandingAmount: 30000,
            currentMonthSpend: 12000
          },
          {
            cardId: 'CC003',
            creditLimit: 75000,
            availableCredit: 50000,
            outstandingAmount: 25000,
            currentMonthSpend: 9500
          }
        ];
        setTimeout(function() {
          deferred.resolve(mockData);
        }, 300);
        return deferred.promise;
      }
    }]);
})();