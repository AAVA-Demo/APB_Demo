(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('transactionService', ['$http', '$q', function($http, $q) {
      this.getTransactions = function(userId, period) {
        const deferred = $q.defer();
        $http.get('/api/transactions?userId=' + userId + '&period=' + period).then(function(response) {
          deferred.resolve(response.data);
        }).catch(function(error) {
          const mockTransactions = [
            {transactionId: 't1', cardId: 'card1', date: new Date('2024-01-15'), amount: 1250, category: 'Food & Dining', merchant: 'Restaurant ABC', description: 'Dinner'},
            {transactionId: 't2', cardId: 'card1', date: new Date('2024-01-18'), amount: 3500, category: 'Fuel', merchant: 'Petrol Pump XYZ', description: 'Fuel'},
            {transactionId: 't3', cardId: 'card2', date: new Date('2024-01-20'), amount: 8900, category: 'Shopping', merchant: 'Mall Store', description: 'Clothing'},
            {transactionId: 't4', cardId: 'card1', date: new Date('2024-01-25'), amount: 15000, category: 'Travel', merchant: 'Airlines', description: 'Flight tickets'},
            {transactionId: 't5', cardId: 'card2', date: new Date('2024-02-05'), amount: 2500, category: 'Entertainment', merchant: 'Cinema Hall', description: 'Movie tickets'},
            {transactionId: 't6', cardId: 'card1', date: new Date('2024-02-10'), amount: 1800, category: 'Utilities', merchant: 'Electric Company', description: 'Electricity bill'},
            {transactionId: 't7', cardId: 'card2', date: new Date('2024-02-15'), amount: 5600, category: 'Healthcare', merchant: 'Hospital', description: 'Medical checkup'},
            {transactionId: 't8', cardId: 'card1', date: new Date('2024-02-20'), amount: 12000, category: 'Education', merchant: 'Online Course', description: 'Course fee'},
            {transactionId: 't9', cardId: 'card2', date: new Date('2024-02-25'), amount: 950, category: 'Miscellaneous', merchant: 'General Store', description: 'Misc items'},
            {transactionId: 't10', cardId: 'card1', date: new Date('2024-03-01'), amount: 2200, category: 'Food & Dining', merchant: 'Cafe', description: 'Coffee'},
            {transactionId: 't11', cardId: 'card2', date: new Date('2024-03-05'), amount: 4100, category: 'Fuel', merchant: 'Gas Station', description: 'Fuel'},
            {transactionId: 't12', cardId: 'card1', date: new Date('2024-03-10'), amount: 7800, category: 'Shopping', merchant: 'Electronics Store', description: 'Gadgets'},
            {transactionId: 't13', cardId: 'card2', date: new Date('2024-03-15'), amount: 3400, category: 'Entertainment', merchant: 'Concert', description: 'Concert tickets'},
            {transactionId: 't14', cardId: 'card1', date: new Date('2024-03-20'), amount: 1950, category: 'Utilities', merchant: 'Water Supply', description: 'Water bill'},
            {transactionId: 't15', cardId: 'card2', date: new Date('2024-03-25'), amount: 6700, category: 'Healthcare', merchant: 'Pharmacy', description: 'Medicines'}
          ];
          deferred.resolve(mockTransactions);
        });
        return deferred.promise;
      };
    }]);
})();