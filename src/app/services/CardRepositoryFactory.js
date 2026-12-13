(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardRepositoryFactory', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var cache = $cacheFactory('cardCache');
      var mockCards = [
        {cardId: 'C001', cardNumber: '****1234', cardHolderName: 'John Doe', bankName: 'Chase Bank', cardType: 'Visa', creditLimit: 10000, currentBalance: 3500, availableCredit: 6500, outstandingAmount: 3500, dueDate: new Date('2024-02-15'), minimumDue: 350, lastUpdated: new Date()},
        {cardId: 'C002', cardNumber: '****5678', cardHolderName: 'John Doe', bankName: 'Citibank', cardType: 'Mastercard', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, outstandingAmount: 5000, dueDate: new Date('2024-02-20'), minimumDue: 500, lastUpdated: new Date()},
        {cardId: 'C003', cardNumber: '****9012', cardHolderName: 'John Doe', bankName: 'Bank of America', cardType: 'Amex', creditLimit: 8000, currentBalance: 2000, availableCredit: 6000, outstandingAmount: 2000, dueDate: new Date('2024-02-18'), minimumDue: 200, lastUpdated: new Date()}
      ];
      var mockTransactionsByCard = {
        'C001': [
          {transactionId: 'T001', cardId: 'C001', amount: 150, date: new Date('2023-12-15'), category: 'Food & Dining', merchant: 'Restaurant A'},
          {transactionId: 'T002', cardId: 'C001', amount: 200, date: new Date('2023-11-15'), category: 'Shopping', merchant: 'Store B'},
          {transactionId: 'T003', cardId: 'C001', amount: 180, date: new Date('2023-10-15'), category: 'Fuel', merchant: 'Gas Station C'}
        ],
        'C002': [
          {transactionId: 'T004', cardId: 'C002', amount: 500, date: new Date('2023-12-20'), category: 'Travel', merchant: 'Airline D'},
          {transactionId: 'T005', cardId: 'C002', amount: 450, date: new Date('2023-11-20'), category: 'Shopping', merchant: 'Mall E'},
          {transactionId: 'T006', cardId: 'C002', amount: 400, date: new Date('2023-10-20'), category: 'Entertainment', merchant: 'Theater F'}
        ],
        'C003': [
          {transactionId: 'T007', cardId: 'C003', amount: 250, date: new Date('2023-12-25'), category: 'Healthcare', merchant: 'Hospital G'},
          {transactionId: 'T008', cardId: 'C003', amount: 220, date: new Date('2023-11-25'), category: 'Education', merchant: 'School H'},
          {transactionId: 'T009', cardId: 'C003', amount: 200, date: new Date('2023-10-25'), category: 'Utilities', merchant: 'Utility I'}
        ]
      };
      return {
        fetchAllCards: function() {
          var cached = cache.get('allCards');
          if (cached) {
            return $q.resolve(cached);
          }
          var deferred = $q.defer();
          setTimeout(function() {
            cache.put('allCards', mockCards);
            deferred.resolve(angular.copy(mockCards));
          }, 300);
          return deferred.promise;
        },
        fetchCardTransactions: function(cardId) {
          var deferred = $q.defer();
          setTimeout(function() {
            var txns = mockTransactionsByCard[cardId] || [];
            deferred.resolve(angular.copy(txns));
          }, 300);
          return deferred.promise;
        },
        getCardById: function(cardId) {
          return mockCards.find(function(c) { return c.cardId === cardId; });
        }
      };
    }]);
})();