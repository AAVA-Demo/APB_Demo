(function() {
  'use strict';
  angular.module('transactionModule')
    .service('cardManagementService', ['$http', '$q', function($http, $q) {
      this.getCards = function() {
        const deferred = $q.defer();
        const mockCards = [
          {cardId: 'C001', cardName: 'Platinum Card', cardNumber: '**** **** **** 1234', cardType: 'Visa'},
          {cardId: 'C002', cardName: 'Gold Card', cardNumber: '**** **** **** 5678', cardType: 'MasterCard'},
          {cardId: 'C003', cardName: 'Silver Card', cardNumber: '**** **** **** 9012', cardType: 'Amex'}
        ];
        setTimeout(function() {
          deferred.resolve(mockCards);
        }, 100);
        return deferred.promise;
      };
    }]);
})();