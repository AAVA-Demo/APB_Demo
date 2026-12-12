(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      var mockTransactions = {
        'card_001': [
          {transactionId: 'txn_001', amount: 125.50, merchantName: 'Starbucks', category: 'Food & Dining', transactionDate: new Date('2024-01-15')},
          {transactionId: 'txn_002', amount: 450.00, merchantName: 'Amazon', category: 'Shopping', transactionDate: new Date('2024-01-18')},
          {transactionId: 'txn_003', amount: 75.25, merchantName: 'Shell Gas', category: 'Fuel', transactionDate: new Date('2024-01-20')}
        ],
        'card_002': [
          {transactionId: 'txn_004', amount: 890.00, merchantName: 'Delta Airlines', category: 'Travel', transactionDate: new Date('2024-01-10')},
          {transactionId: 'txn_005', amount: 65.00, merchantName: 'Netflix', category: 'Entertainment', transactionDate: new Date('2024-01-12')}
        ],
        'card_003': [
          {transactionId: 'txn_006', amount: 320.00, merchantName: 'Whole Foods', category: 'Food & Dining', transactionDate: new Date('2024-01-14')},
          {transactionId: 'txn_007', amount: 150.00, merchantName: 'Electric Company', category: 'Utilities', transactionDate: new Date('2024-01-16')}
        ]
      };
      self.getCardTransactions = function(cardId) {
        var deferred = $q.defer();
        $http.get(API_CONFIG.baseUrl + '/cards/' + cardId + '/transactions')
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function() {
            deferred.resolve(mockTransactions[cardId] || []);
          });
        return deferred.promise;
      };
    }]);
})();