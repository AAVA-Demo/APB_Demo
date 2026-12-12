(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardDataService', CardDataService);
  CardDataService.$inject = ['$http', '$q', 'AuthService'];
  function CardDataService($http, $q, AuthService) {
    var service = {
      getUserCards: getUserCards,
      getCardDetails: getCardDetails
    };
    return service;
    function getUserCards() {
      var userId = AuthService.getUserId();
      var deferred = $q.defer();
      $http.get('/api/users/' + userId + '/cards')
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function() {
          var mockCards = [
            { cardId: 'card-001', userId: userId, cardNumber: '4532123456781234', cardHolderName: 'John Doe', cardType: 'Visa', bankName: 'HDFC Bank', creditLimit: 200000, currentBalance: 65432.10, availableCredit: 134567.90, outstandingAmount: 65432.10, dueDate: new Date(2026, 0, 15), isActive: true },
            { cardId: 'card-002', userId: userId, cardNumber: '5425233430105678', cardHolderName: 'John Doe', cardType: 'Mastercard', bankName: 'ICICI Bank', creditLimit: 150000, currentBalance: 45123.20, availableCredit: 104876.80, outstandingAmount: 45123.20, dueDate: new Date(2026, 0, 20), isActive: true },
            { cardId: 'card-003', userId: userId, cardNumber: '378282246310012', cardHolderName: 'John Doe', cardType: 'Amex', bankName: 'American Express', creditLimit: 150000, currentBalance: 35123.20, availableCredit: 114876.80, outstandingAmount: 35123.20, dueDate: new Date(2026, 0, 25), isActive: true },
            { cardId: 'card-004', userId: userId, cardNumber: '6011111111111117', cardHolderName: 'John Doe', cardType: 'Discover', bankName: 'Axis Bank', creditLimit: 100000, currentBalance: 25000, availableCredit: 75000, outstandingAmount: 25000, dueDate: new Date(2026, 0, 18), isActive: true }
          ];
          deferred.resolve(mockCards);
        });
      return deferred.promise;
    }
    function getCardDetails(cardId) {
      var deferred = $q.defer();
      $http.get('/api/cards/' + cardId)
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function() {
          deferred.reject('Card not found');
        });
      return deferred.promise;
    }
  }
})();