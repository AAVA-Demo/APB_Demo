(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardTransactionFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var factory = {};
      factory.getCardTransactions = function(cardId) {
        var deferred = $q.defer();
        $http.get(API_ENDPOINTS.cards + '/' + cardId + '/transactions')
          .then(function(response) {
            deferred.resolve(response.data);
          }, function(error) {
            var mockData = [
              { transactionId: 'T001', cardId: cardId, amount: 2000, date: '2026-12-01', category: 'Food & Dining', merchant: 'Restaurant ABC' },
              { transactionId: 'T002', cardId: cardId, amount: 1500, date: '2026-12-03', category: 'Fuel', merchant: 'Gas Station XYZ' },
              { transactionId: 'T003', cardId: cardId, amount: 3000, date: '2026-12-05', category: 'Shopping', merchant: 'Mall Store' },
              { transactionId: 'T004', cardId: cardId, amount: 5000, date: '2026-12-08', category: 'Travel', merchant: 'Airline Booking' },
              { transactionId: 'T005', cardId: cardId, amount: 1000, date: '2026-12-10', category: 'Entertainment', merchant: 'Cinema' }
            ];
            deferred.resolve(mockData);
          });
        return deferred.promise;
      };
      return factory;
    }]);
})();