(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var self = this;
      self.getAllCardSummaries = function(userId) {
        var deferred = $q.defer();
        var mockData = [
          {cardId: 'card1', monthlySpend: 1250.50, creditLimit: 10000, availableCredit: 7500, outstandingBalance: 2500},
          {cardId: 'card2', monthlySpend: 890.75, creditLimit: 5000, availableCredit: 3200, outstandingBalance: 1800},
          {cardId: 'card3', monthlySpend: 450.00, creditLimit: 15000, availableCredit: 13500, outstandingBalance: 1500}
        ];
        deferred.resolve(mockData);
        return deferred.promise;
      };
    }]);
})();