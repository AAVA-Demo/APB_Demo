(function() {
  'use strict';
  angular.module('dashboardKpiModule')
    .service('CreditCardDataService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getAllCards = function() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
          .then(function(response) {
            return response.data || mockCards();
          })
          .catch(function() {
            return mockCards();
          });
      };
      self.getMonthlyTransactions = function() {
        var currentMonth = new Date().toISOString().slice(0, 7);
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '?month=' + currentMonth)
          .then(function(response) {
            return response.data || mockTransactions();
          })
          .catch(function() {
            return mockTransactions();
          });
      };
      function mockCards() {
        return [
          {cardId: 'c1', cardNumber: '****1234', cardType: 'Visa', issuer: 'Chase', creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, outstandingAmount: 2500, lastUpdated: new Date()},
          {cardId: 'c2', cardNumber: '****5678', cardType: 'MasterCard', issuer: 'Citi', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, outstandingAmount: 5000, lastUpdated: new Date()},
          {cardId: 'c3', cardNumber: '****9012', cardType: 'Amex', issuer: 'American Express', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, outstandingAmount: 8000, lastUpdated: new Date()}
        ];
      }
      function mockTransactions() {
        return [
          {transactionId: 't1', cardId: 'c1', amount: 150, date: new Date(), category: 'Food & Dining', description: 'Restaurant'},
          {transactionId: 't2', cardId: 'c1', amount: 80, date: new Date(), category: 'Fuel', description: 'Gas Station'},
          {transactionId: 't3', cardId: 'c2', amount: 300, date: new Date(), category: 'Shopping', description: 'Online Store'},
          {transactionId: 't4', cardId: 'c2', amount: 500, date: new Date(), category: 'Travel', description: 'Flight Ticket'},
          {transactionId: 't5', cardId: 'c3', amount: 200, date: new Date(), category: 'Entertainment', description: 'Concert'},
          {transactionId: 't6', cardId: 'c3', amount: 120, date: new Date(), category: 'Utilities', description: 'Electric Bill'}
        ];
      }
    }]);
})();