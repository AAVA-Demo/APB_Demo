(function() {
  'use strict';
  angular.module('creditCardApp').service('transactionService', ['$http', '$q', 'authService', function($http, $q, authService) {
    var self = this;
    var mockTransactions = [
      {transactionId: 'T001', cardId: 'C001', date: new Date('2024-03-01'), merchantName: 'Starbucks', merchantCode: '5812', amount: 25.50, category: 'Food & Dining', description: 'Coffee'},
      {transactionId: 'T002', cardId: 'C001', date: new Date('2024-03-02'), merchantName: 'Shell Gas', merchantCode: '5541', amount: 60.00, category: 'Fuel', description: 'Gasoline'},
      {transactionId: 'T003', cardId: 'C002', date: new Date('2024-03-03'), merchantName: 'Amazon', merchantCode: '5999', amount: 150.00, category: 'Shopping', description: 'Electronics'},
      {transactionId: 'T004', cardId: 'C002', date: new Date('2024-03-04'), merchantName: 'Delta Airlines', merchantCode: '4511', amount: 450.00, category: 'Travel', description: 'Flight ticket'},
      {transactionId: 'T005', cardId: 'C003', date: new Date('2024-03-05'), merchantName: 'Netflix', merchantCode: '7832', amount: 15.99, category: 'Entertainment', description: 'Subscription'},
      {transactionId: 'T006', cardId: 'C003', date: new Date('2024-03-06'), merchantName: 'Electric Company', merchantCode: '4900', amount: 120.00, category: 'Utilities', description: 'Electric bill'},
      {transactionId: 'T007', cardId: 'C001', date: new Date('2024-03-07'), merchantName: 'CVS Pharmacy', merchantCode: '5912', amount: 45.00, category: 'Healthcare', description: 'Medication'},
      {transactionId: 'T008', cardId: 'C002', date: new Date('2024-03-08'), merchantName: 'Coursera', merchantCode: '8299', amount: 79.00, category: 'Education', description: 'Online course'},
      {transactionId: 'T009', cardId: 'C003', date: new Date('2024-03-09'), merchantName: 'Walmart', merchantCode: '5411', amount: 95.00, category: 'Shopping', description: 'Groceries'},
      {transactionId: 'T010', cardId: 'C001', date: new Date('2024-03-10'), merchantName: 'Chipotle', merchantCode: '5814', amount: 32.00, category: 'Food & Dining', description: 'Lunch'},
      {transactionId: 'T011', cardId: 'C002', date: new Date('2024-03-11'), merchantName: 'BP Gas', merchantCode: '5541', amount: 55.00, category: 'Fuel', description: 'Gasoline'},
      {transactionId: 'T012', cardId: 'C003', date: new Date('2024-03-12'), merchantName: 'Spotify', merchantCode: '5735', amount: 9.99, category: 'Entertainment', description: 'Music subscription'},
      {transactionId: 'T013', cardId: 'C001', date: new Date('2024-03-13'), merchantName: 'Uber', merchantCode: '4121', amount: 28.50, category: 'Travel', description: 'Ride'},
      {transactionId: 'T014', cardId: 'C002', date: new Date('2024-03-14'), merchantName: 'Target', merchantCode: '5310', amount: 110.00, category: 'Shopping', description: 'Home goods'},
      {transactionId: 'T015', cardId: 'C003', date: new Date('2024-03-15'), merchantName: 'Other', merchantCode: '9999', amount: 50.00, category: 'Miscellaneous', description: 'Misc expense'}
    ];
    self.getTransactions = function(filter) {
      var deferred = $q.defer();
      var filtered = mockTransactions;
      if (filter) {
        if (filter.cardIds && filter.cardIds.length > 0) {
          filtered = filtered.filter(function(t) {
            return filter.cardIds.indexOf(t.cardId) !== -1;
          });
        }
        if (filter.startDate) {
          filtered = filtered.filter(function(t) {
            return new Date(t.date) >= new Date(filter.startDate);
          });
        }
        if (filter.endDate) {
          filtered = filtered.filter(function(t) {
            return new Date(t.date) <= new Date(filter.endDate);
          });
        }
        if (filter.categories && filter.categories.length > 0) {
          filtered = filtered.filter(function(t) {
            return filter.categories.indexOf(t.category) !== -1;
          });
        }
      }
      setTimeout(function() {
        deferred.resolve(angular.copy(filtered));
      }, 400);
      return deferred.promise;
    };
  }]);
})();