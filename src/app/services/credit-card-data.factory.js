(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', CreditCardDataFactory);
  CreditCardDataFactory.$inject = ['$http', '$q', 'API_BASE_URL'];
  function CreditCardDataFactory($http, $q, API_BASE_URL) {
    var mockCards = [
      {cardId: 'CC001', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', issuer: 'Chase', totalCreditLimit: 10000, outstandingBalance: 2500, currentMonthSpend: 1200, lastTransactionDate: new Date('2024-01-15'), status: 'Active', expiryDate: '12/26'},
      {cardId: 'CC002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', issuer: 'Citi', totalCreditLimit: 15000, outstandingBalance: 4500, currentMonthSpend: 2100, lastTransactionDate: new Date('2024-01-14'), status: 'Active', expiryDate: '08/27'},
      {cardId: 'CC003', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', issuer: 'American Express', totalCreditLimit: 20000, outstandingBalance: 8000, currentMonthSpend: 3500, lastTransactionDate: new Date('2024-01-16'), status: 'Active', expiryDate: '03/28'},
      {cardId: 'CC004', cardNumber: '**** **** **** 3456', cardType: 'Visa', cardHolderName: 'John Doe', issuer: 'Bank of America', totalCreditLimit: 12000, outstandingBalance: 3200, currentMonthSpend: 1800, lastTransactionDate: new Date('2024-01-13'), status: 'Active', expiryDate: '06/25'},
      {cardId: 'CC005', cardNumber: '**** **** **** 7890', cardType: 'Discover', cardHolderName: 'John Doe', issuer: 'Discover', totalCreditLimit: 8000, outstandingBalance: 1500, currentMonthSpend: 900, lastTransactionDate: new Date('2024-01-12'), status: 'Active', expiryDate: '11/26'}
    ];
    return {
      fetchAllCards: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          var cards = angular.copy(mockCards).map(function(card) {
            card.availableCredit = card.totalCreditLimit - card.outstandingBalance;
            return card;
          });
          deferred.resolve(cards);
        }, 300);
        return deferred.promise;
      }
    };
  }
})();