(function() {
  'use strict';
  angular.module('creditCardApp.services')
    .service('ApiService', ['$http', '$q', function($http, $q) {
      var baseUrl = 'https://api.creditcard.demo';
      var mockData = {
        cards: [
          {cardId: 'CC001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', bankName: 'Chase Bank', creditLimit: 10000, availableCredit: 7500, outstandingAmount: 2500, currentMonthSpend: 1200, expiryDate: '12/25', status: 'Active'},
          {cardId: 'CC002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'Mastercard', bankName: 'Citi Bank', creditLimit: 15000, availableCredit: 12000, outstandingAmount: 3000, currentMonthSpend: 1800, expiryDate: '06/26', status: 'Active'},
          {cardId: 'CC003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', bankName: 'American Express', creditLimit: 20000, availableCredit: 15000, outstandingAmount: 5000, currentMonthSpend: 2500, expiryDate: '03/27', status: 'Active'}
        ],
        transactions: [
          {transactionId: 'T001', cardId: 'CC001', amount: 85.50, merchant: 'Starbucks', category: 'Food & Dining', transactionDate: new Date('2024-01-15'), description: 'Coffee'},
          {transactionId: 'T002', cardId: 'CC001', amount: 120.00, merchant: 'Shell Gas', category: 'Fuel', transactionDate: new Date('2024-01-16'), description: 'Gasoline'},
          {transactionId: 'T003', cardId: 'CC002', amount: 450.00, merchant: 'Amazon', category: 'Shopping', transactionDate: new Date('2024-01-17'), description: 'Electronics'},
          {transactionId: 'T004', cardId: 'CC002', amount: 1200.00, merchant: 'Delta Airlines', category: 'Travel', transactionDate: new Date('2024-01-18'), description: 'Flight Ticket'},
          {transactionId: 'T005', cardId: 'CC003', amount: 75.00, merchant: 'Netflix', category: 'Entertainment', transactionDate: new Date('2024-01-19'), description: 'Subscription'},
          {transactionId: 'T006', cardId: 'CC003', amount: 200.00, merchant: 'Electric Company', category: 'Utilities', transactionDate: new Date('2024-01-20'), description: 'Bill Payment'},
          {transactionId: 'T007', cardId: 'CC001', amount: 150.00, merchant: 'CVS Pharmacy', category: 'Healthcare', transactionDate: new Date('2024-01-21'), description: 'Medicine'},
          {transactionId: 'T008', cardId: 'CC002', amount: 500.00, merchant: 'University Bookstore', category: 'Education', transactionDate: new Date('2024-01-22'), description: 'Textbooks'},
          {transactionId: 'T009', cardId: 'CC003', amount: 50.00, merchant: 'Local Store', category: 'Miscellaneous', transactionDate: new Date('2024-01-23'), description: 'General Purchase'},
          {transactionId: 'T010', cardId: 'CC001', amount: 95.00, merchant: 'Olive Garden', category: 'Food & Dining', transactionDate: new Date('2024-02-01'), description: 'Dinner'},
          {transactionId: 'T011', cardId: 'CC002', amount: 110.00, merchant: 'BP Gas', category: 'Fuel', transactionDate: new Date('2024-02-02'), description: 'Fuel'},
          {transactionId: 'T012', cardId: 'CC003', amount: 800.00, merchant: 'Best Buy', category: 'Shopping', transactionDate: new Date('2024-02-03'), description: 'Laptop'},
          {transactionId: 'T013', cardId: 'CC001', amount: 600.00, merchant: 'Hilton Hotel', category: 'Travel', transactionDate: new Date('2024-02-04'), description: 'Hotel Stay'},
          {transactionId: 'T014', cardId: 'CC002', amount: 45.00, merchant: 'Spotify', category: 'Entertainment', transactionDate: new Date('2024-02-05'), description: 'Music Subscription'},
          {transactionId: 'T015', cardId: 'CC003', amount: 180.00, merchant: 'Water Utility', category: 'Utilities', transactionDate: new Date('2024-02-06'), description: 'Water Bill'}
        ]
      };
      this.fetchAllCreditCards = function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve({data: mockData.cards});
        }, 300);
        return deferred.promise;
      };
      this.fetchCardDetails = function(cardId) {
        var deferred = $q.defer();
        setTimeout(function() {
          var card = mockData.cards.find(function(c) { return c.cardId === cardId; });
          if (card) {
            deferred.resolve({data: card});
          } else {
            deferred.reject({error: 'Card not found'});
          }
        }, 200);
        return deferred.promise;
      };
      this.fetchTransactions = function(dateRange) {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve({data: mockData.transactions});
        }, 400);
        return deferred.promise;
      };
    }]);
})();