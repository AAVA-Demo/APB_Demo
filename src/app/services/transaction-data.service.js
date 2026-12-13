(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionDataService', ['$http', '$q', function($http, $q) {
    var self = this;
    var mockTransactions = [
      {transactionId: 't1', cardId: 'card1', amount: 1200.50, date: new Date('2024-12-05'), merchantName: 'Restaurant ABC', category: 'Food & Dining', description: 'Dinner'},
      {transactionId: 't2', cardId: 'card1', amount: 3500.00, date: new Date('2024-12-10'), merchantName: 'Petrol Pump', category: 'Fuel', description: 'Fuel'},
      {transactionId: 't3', cardId: 'card2', amount: 15000.00, date: new Date('2024-12-12'), merchantName: 'Amazon', category: 'Shopping', description: 'Electronics'},
      {transactionId: 't4', cardId: 'card2', amount: 25000.00, date: new Date('2024-12-15'), merchantName: 'Flight Booking', category: 'Travel', description: 'Flight tickets'},
      {transactionId: 't5', cardId: 'card3', amount: 2500.00, date: new Date('2024-12-18'), merchantName: 'Movie Theater', category: 'Entertainment', description: 'Movie tickets'},
      {transactionId: 't6', cardId: 'card3', amount: 1800.00, date: new Date('2024-12-20'), merchantName: 'Electricity Board', category: 'Utilities', description: 'Electricity bill'},
      {transactionId: 't7', cardId: 'card1', amount: 5000.00, date: new Date('2024-11-25'), merchantName: 'Hospital', category: 'Healthcare', description: 'Medical checkup'},
      {transactionId: 't8', cardId: 'card2', amount: 12000.00, date: new Date('2024-11-20'), merchantName: 'University', category: 'Education', description: 'Course fee'},
      {transactionId: 't9', cardId: 'card1', amount: 800.00, date: new Date('2024-10-15'), merchantName: 'Misc Store', category: 'Miscellaneous', description: 'General items'},
      {transactionId: 't10', cardId: 'card2', amount: 2200.00, date: new Date('2024-09-10'), merchantName: 'Restaurant XYZ', category: 'Food & Dining', description: 'Lunch'}
    ];
    self.getCurrentMonthTransactions = function() {
      var deferred = $q.defer();
      setTimeout(function() {
        var currentMonth = new Date().getMonth();
        var currentYear = new Date().getFullYear();
        var filtered = mockTransactions.filter(function(t) {
          var tDate = new Date(t.date);
          return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
        });
        deferred.resolve(filtered);
      }, 250);
      return deferred.promise;
    };
    self.fetchTransactions = function(filter) {
      var deferred = $q.defer();
      setTimeout(function() {
        var filtered = mockTransactions;
        if (filter && filter.startDate && filter.endDate) {
          filtered = mockTransactions.filter(function(t) {
            var tDate = new Date(t.date);
            return tDate >= new Date(filter.startDate) && tDate <= new Date(filter.endDate);
          });
        }
        if (filter && filter.selectedCategories && filter.selectedCategories.length > 0) {
          filtered = filtered.filter(function(t) {
            return filter.selectedCategories.indexOf(t.category) !== -1;
          });
        }
        if (filter && filter.cardIds && filter.cardIds.length > 0) {
          filtered = filtered.filter(function(t) {
            return filter.cardIds.indexOf(t.cardId) !== -1;
          });
        }
        deferred.resolve(filtered);
      }, 300);
      return deferred.promise;
    };
    self.getTransactionsByCardId = function(cardId) {
      var deferred = $q.defer();
      setTimeout(function() {
        var filtered = mockTransactions.filter(function(t) { return t.cardId === cardId; });
        deferred.resolve(filtered);
      }, 200);
      return deferred.promise;
    };
  }]);
})();