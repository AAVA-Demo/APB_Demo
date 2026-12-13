(function() {
  'use strict';
  angular.module('creditCard.dashboard')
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
    function mockCards() {
      return [
        {cardId: '1', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardholderName: 'John Doe', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, status: 'Active'},
        {cardId: '2', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', cardholderName: 'John Doe', creditLimit: 30000, availableCredit: 25000, outstandingAmount: 5000, status: 'Active'},
        {cardId: '3', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardholderName: 'John Doe', creditLimit: 70000, availableCredit: 60000, outstandingAmount: 10000, status: 'Active'}
      ];
    }
  }
})();