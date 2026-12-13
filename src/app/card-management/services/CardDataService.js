(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .service('CardDataService', ['$http', '$q', 'API_CONFIG', CardDataService]);
  function CardDataService($http, $q, API_CONFIG) {
    var self = this;
    self.getAllCards = function() {
      var deferred = $q.defer();
      $http.get(API_CONFIG.baseUrl + '/cards', {timeout: API_CONFIG.timeout})
        .then(function(response) {
          deferred.resolve(response.data || mockCards());
        })
        .catch(function(error) {
          deferred.resolve(mockCards());
        });
      return deferred.promise;
    };
    self.getCardById = function(cardId) {
      var deferred = $q.defer();
      $http.get(API_CONFIG.baseUrl + '/cards/' + cardId, {timeout: API_CONFIG.timeout})
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function(error) {
          var cards = mockCards();
          var card = cards.find(function(c) { return c.cardId === cardId; });
          deferred.resolve(card);
        });
      return deferred.promise;
    };
    function mockCards() {
      return [
        {cardId: '1', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardholderName: 'John Doe', issuerName: 'HDFC Bank', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, expiryDate: '12/25', status: 'Active'},
        {cardId: '2', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', cardholderName: 'John Doe', issuerName: 'ICICI Bank', creditLimit: 30000, availableCredit: 25000, outstandingAmount: 5000, expiryDate: '06/26', status: 'Active'},
        {cardId: '3', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardholderName: 'John Doe', issuerName: 'American Express', creditLimit: 70000, availableCredit: 60000, outstandingAmount: 10000, expiryDate: '03/27', status: 'Active'},
        {cardId: '4', cardNumber: '**** **** **** 3456', cardType: 'Visa', cardholderName: 'John Doe', issuerName: 'SBI Card', creditLimit: 40000, availableCredit: 38000, outstandingAmount: 2000, expiryDate: '09/25', status: 'Active'}
      ];
    }
  }
})();