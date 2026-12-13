(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', function($http, $q) {
    var self = this;
    self.getAllCards = function(userId) {
      var deferred = $q.defer();
      $http.get('/api/creditcards?userId=' + userId)
        .then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          var mockData = [
            {cardId: 'card-001', cardNumber: '**** **** **** 1234', cardType: 'Visa', issuer: 'Chase', creditLimit: 10000, currentBalance: 3500, availableCredit: 6500, outstandingAmount: 3500, monthlySpend: 2200},
            {cardId: 'card-002', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', issuer: 'Citi', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, outstandingAmount: 5000, monthlySpend: 3800},
            {cardId: 'card-003', cardNumber: '**** **** **** 9012', cardType: 'Amex', issuer: 'American Express', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, outstandingAmount: 8000, monthlySpend: 4500}
          ];
          deferred.resolve(mockData);
        });
      return deferred.promise;
    };
  }]);
})();