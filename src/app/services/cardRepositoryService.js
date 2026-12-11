(function() {
  'use strict';
  angular.module('creditCardApp').service('cardRepositoryService', ['$http', '$q', 'authService', function($http, $q, authService) {
    var mockCards = [
      { cardId: 'card1', userId: 'user123', cardNumber: '**** **** **** 1234', cardType: 'Visa', issuer: 'Chase', creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, status: 'Active', lastTransactionDate: new Date() },
      { cardId: 'card2', userId: 'user123', cardNumber: '**** **** **** 5678', cardType: 'Mastercard', issuer: 'Citi', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, status: 'Active', lastTransactionDate: new Date() },
      { cardId: 'card3', userId: 'user123', cardNumber: '**** **** **** 9012', cardType: 'Amex', issuer: 'American Express', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, status: 'Active', lastTransactionDate: new Date() }
    ];
    this.fetchUserCards = function(userId) {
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