(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    var self = this;
    var mockTransactions = [
      {transactionId: 't1', cardId: 'card1', amount: 45.50, category: 'Food & Dining', merchantName: 'Starbucks', transactionDate: new Date('2024-01-15'), description: 'Coffee'},
      {transactionId: 't2', cardId: 'card1', amount: 120.00, category: 'Fuel', merchantName: 'Shell', transactionDate: new Date('2024-01-18'), description: 'Gas'},
      {transactionId: 't3', cardId: 'card2', amount: 250.00, category: 'Shopping', merchantName: 'Amazon', transactionDate: new Date('2024-01-20'), description: 'Electronics'},
      {transactionId: 't4', cardId: 'card2', amount: 500.00, category: 'Travel', merchantName: 'Delta Airlines', transactionDate: new Date('2024-01-22'), description: 'Flight'},
      {transactionId: 't5', cardId: 'card3', amount: 75.00, category: 'Entertainment', merchantName: 'Netflix', transactionDate: new Date('2024-01-25'), description: 'Subscription'},
      {transactionId: 't6', cardId: 'card3', amount: 150.00, category: 'Utilities', merchantName: 'Electric Co', transactionDate: new Date('2024-01-28'), description: 'Bill'},
      {transactionId: 't7', cardId: 'card1', amount: 200.00, category: 'Healthcare', merchantName: 'CVS Pharmacy', transactionDate: new Date('2024-02-01'), description: 'Prescription'},
      {transactionId: 't8', cardId: 'card2', amount: 300.00, category: 'Education', merchantName: 'Coursera', transactionDate: new Date('2024-02-05'), description: 'Course'},
      {transactionId: 't9', cardId: 'card3', amount: 50.00, category: 'Miscellaneous', merchantName: 'Post Office', transactionDate: new Date('2024-02-10'), description: 'Stamps'}
    ];
    for (var i = 0; i < 12; i++) {
      var month = new Date();
      month.setMonth(month.getMonth() - i);
      ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'].forEach(function(cat) {
        mockTransactions.push({
          transactionId: 't' + Math.random(),
          cardId: ['card1', 'card2', 'card3'][Math.floor(Math.random() * 3)],
          amount: Math.random() * 500 + 50,
          category: cat,
          merchantName: 'Merchant ' + cat,
          transactionDate: month,
          description: cat + ' purchase'
        });
      });
    }
    self.getTransactions = function(userId, dateRange) {
      return $q(function(resolve) {
        setTimeout(function() {
          var filtered = mockTransactions;
          if (dateRange && dateRange.from && dateRange.to) {
            filtered = mockTransactions.filter(function(t) {
              return t.transactionDate >= dateRange.from && t.transactionDate <= dateRange.to;
            });
          }
          resolve(filtered);
        }, 400);
      });
    };
    self.getMonthlySpend = function(userId) {
      var now = new Date();
      var currentMonth = mockTransactions.filter(function(t) {
        return t.transactionDate.getMonth() === now.getMonth() && t.transactionDate.getFullYear() === now.getFullYear();
      }).reduce(function(sum, t) { return sum + t.amount; }, 0);
      var prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      var previousMonth = mockTransactions.filter(function(t) {
        return t.transactionDate.getMonth() === prevMonth.getMonth() && t.transactionDate.getFullYear() === prevMonth.getFullYear();
      }).reduce(function(sum, t) { return sum + t.amount; }, 0);
      return $q.resolve({
        currentMonth: currentMonth,
        previousMonth: previousMonth,
        percentageChange: previousMonth > 0 ? ((currentMonth - previousMonth) / previousMonth * 100) : 0
      });
    };
  }]);
})();