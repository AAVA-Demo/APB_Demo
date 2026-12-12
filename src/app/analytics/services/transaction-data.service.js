(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('TransactionDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      var mockTransactions = [
        {transactionId: 'txn_001', cardId: 'card_001', amount: 125.50, merchantName: 'Starbucks', merchantCategory: '5812', transactionDate: new Date('2023-12-15'), description: 'Coffee', status: 'posted'},
        {transactionId: 'txn_002', cardId: 'card_001', amount: 450.00, merchantName: 'Amazon', merchantCategory: '5311', transactionDate: new Date('2023-12-18'), description: 'Shopping', status: 'posted'},
        {transactionId: 'txn_003', cardId: 'card_001', amount: 75.25, merchantName: 'Shell', merchantCategory: '5541', transactionDate: new Date('2023-12-20'), description: 'Gas', status: 'posted'},
        {transactionId: 'txn_004', cardId: 'card_002', amount: 890.00, merchantName: 'Delta', merchantCategory: '3000', transactionDate: new Date('2024-01-05'), description: 'Flight', status: 'posted'},
        {transactionId: 'txn_005', cardId: 'card_002', amount: 65.00, merchantName: 'Netflix', merchantCategory: '7832', transactionDate: new Date('2024-01-10'), description: 'Streaming', status: 'posted'},
        {transactionId: 'txn_006', cardId: 'card_003', amount: 320.00, merchantName: 'Whole Foods', merchantCategory: '5411', transactionDate: new Date('2024-01-12'), description: 'Groceries', status: 'posted'},
        {transactionId: 'txn_007', cardId: 'card_001', amount: 150.00, merchantName: 'Electric Co', merchantCategory: '4900', transactionDate: new Date('2024-01-15'), description: 'Utility', status: 'posted'},
        {transactionId: 'txn_008', cardId: 'card_002', amount: 200.00, merchantName: 'Target', merchantCategory: '5311', transactionDate: new Date('2024-01-18'), description: 'Shopping', status: 'posted'},
        {transactionId: 'txn_009', cardId: 'card_003', amount: 85.00, merchantName: 'Chevron', merchantCategory: '5541', transactionDate: new Date('2024-01-20'), description: 'Gas', status: 'posted'},
        {transactionId: 'txn_010', cardId: 'card_001', amount: 45.00, merchantName: 'Chipotle', merchantCategory: '5812', transactionDate: new Date('2024-01-22'), description: 'Lunch', status: 'posted'}
      ];
      self.getTransactions = function(startDate, endDate) {
        var deferred = $q.defer();
        var url = API_CONFIG.baseUrl + '/transactions?startDate=' + startDate + '&endDate=' + endDate;
        $http.get(url)
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function() {
            deferred.resolve(mockTransactions);
          });
        return deferred.promise;
      };
    }]);
})();