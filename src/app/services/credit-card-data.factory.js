(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$q', '$timeout', '$log', function($q, $timeout, $log) {
      var mockCards = [
        {cardId: 'card001', userId: 'user123', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 50000, outstandingAmount: 12500, availableCredit: 37500, expiryDate: '12/25', isActive: true},
        {cardId: 'card002', userId: 'user123', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 30000, outstandingAmount: 8000, availableCredit: 22000, expiryDate: '06/26', isActive: true},
        {cardId: 'card003', userId: 'user123', cardNumber: '**** **** **** 9012', cardType: 'Amex', cardHolderName: 'John Doe', creditLimit: 70000, outstandingAmount: 15000, availableCredit: 55000, expiryDate: '03/27', isActive: true}
      ];
      return {
        getCreditCards: function() {
          var deferred = $q.defer();
          $timeout(function() {
            $log.info('CreditCardDataFactory: Fetching all credit cards');
            deferred.resolve(angular.copy(mockCards));
          }, 300);
          return deferred.promise;
        },
        fetchUserCards: function(userId) {
          var deferred = $q.defer();
          $timeout(function() {
            $log.info('CreditCardDataFactory: Fetching cards for user ' + userId);
            var userCards = mockCards.filter(function(card) { return card.userId === userId; });
            deferred.resolve(angular.copy(userCards));
          }, 300);
          return deferred.promise;
        }
      };
    }]);
})();