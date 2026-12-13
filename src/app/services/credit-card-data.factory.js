(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', CreditCardDataFactory);
  CreditCardDataFactory.$inject = ['$http', '$q'];
  function CreditCardDataFactory($http, $q) {
    var mockCards = [
      {cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', expiryDate: '12/25', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, outstandingAmount: 15000, lastTransactionDate: new Date('2024-01-10')},
      {cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', expiryDate: '06/26', creditLimit: 75000, currentBalance: 45000, availableCredit: 30000, outstandingAmount: 45000, lastTransactionDate: new Date('2024-01-12')},
      {cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', expiryDate: '03/27', creditLimit: 100000, currentBalance: 25000, availableCredit: 75000, outstandingAmount: 25000, lastTransactionDate: new Date('2024-01-08')}
    ];
    return {
      getAllCards: getAllCards,
      getCardTransactions: getCardTransactions
    };
    function getAllCards(userId) {
      return $q.resolve(angular.copy(mockCards));
    }
    function getCardTransactions(cardId, dateRange) {
      var mockTransactions = [
        {id: 'T001', cardId: cardId, amount: 1200, category: 'Food & Dining', date: new Date('2024-01-05'), description: 'Restaurant', merchantName: 'The Grill House'},
        {id: 'T002', cardId: cardId, amount: 3500, category: 'Shopping', date: new Date('2024-01-07'), description: 'Electronics', merchantName: 'Tech Store'},
        {id: 'T003', cardId: cardId, amount: 800, category: 'Fuel', date: new Date('2024-01-09'), description: 'Gas Station', merchantName: 'Shell'},
        {id: 'T004', cardId: cardId, amount: 2500, category: 'Travel', date: new Date('2024-01-11'), description: 'Flight Booking', merchantName: 'Airlines'},
        {id: 'T005', cardId: cardId, amount: 500, category: 'Entertainment', date: new Date('2024-01-13'), description: 'Movie Tickets', merchantName: 'Cinema'}
      ];
      return $q.resolve(mockTransactions);
    }
  }
})();