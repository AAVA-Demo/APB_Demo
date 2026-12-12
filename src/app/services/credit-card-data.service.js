(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', CreditCardDataService);
  CreditCardDataService.$inject = ['$http', 'API_CONFIG'];
  function CreditCardDataService($http, API_CONFIG) {
    var self = this;
    self.fetchAllCards = function() {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching all cards:', error);
          return [
            {cardId: 'card1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', balance: 2500, creditLimit: 10000, monthlySpend: 1200, outstandingAmount: 2500, status: 'active'},
            {cardId: 'card2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', balance: 1800, creditLimit: 8000, monthlySpend: 900, outstandingAmount: 1800, status: 'active'},
            {cardId: 'card3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', balance: 3200, creditLimit: 15000, monthlySpend: 1500, outstandingAmount: 3200, status: 'active'},
            {cardId: 'card4', cardNumber: '**** **** **** 3456', cardHolderName: 'John Doe', balance: 500, creditLimit: 5000, monthlySpend: 300, outstandingAmount: 500, status: 'active'},
            {cardId: 'card5', cardNumber: '**** **** **** 7890', cardHolderName: 'John Doe', balance: 0, creditLimit: 12000, monthlySpend: 0, outstandingAmount: 0, status: 'inactive'}
          ];
        });
    };
  }
})();