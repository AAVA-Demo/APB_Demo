(function() {
  'use strict';
  angular.module('creditCardApp').service('creditCardService', ['$http', '$q', 'authService', function($http, $q, authService) {
    var mockCards = [
      { cardId: 'card1', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, issuer: 'Chase' },
      { cardId: 'card2', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, issuer: 'Citi' },
      { cardId: 'card3', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, issuer: 'American Express' }
    ];
    this.fetchCards = function(userId) {
      var deferred = $q.defer();
      $http.get('/api/cards?userId=' + userId, { headers: { 'Authorization': 'Bearer ' + authService.getToken() } })
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function() {
          deferred.resolve(mockCards);
        });
      return deferred.promise;
    };
  }]);
})();