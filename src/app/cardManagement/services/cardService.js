(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('cardService', ['$http', '$q', function($http, $q) {
      this.getCardsByIds = function(cardIds) {
        const deferred = $q.defer();
        const idsParam = cardIds.join(',');
        $http.get('/api/creditcards?ids=' + idsParam).then(function(response) {
          deferred.resolve(response.data);
        }).catch(function(error) {
          const mockCards = [
            {
              cardId: 'card1',
              cardNumber: '**** **** **** 1234',
              cardType: 'Visa',
              cardHolderName: 'John Doe',
              expiryDate: '12/25',
              creditLimit: 50000,
              availableCredit: 35000,
              outstandingAmount: 15000,
              monthlySpend: 8500
            },
            {
              cardId: 'card2',
              cardNumber: '**** **** **** 5678',
              cardType: 'MasterCard',
              cardHolderName: 'John Doe',
              expiryDate: '06/26',
              creditLimit: 100000,
              availableCredit: 63500,
              outstandingAmount: 36500,
              monthlySpend: 12300
            },
            {
              cardId: 'card3',
              cardNumber: '**** **** **** 9012',
              cardType: 'Amex',
              cardHolderName: 'John Doe',
              expiryDate: '03/27',
              creditLimit: 75000,
              availableCredit: 55000,
              outstandingAmount: 20000,
              monthlySpend: 9800
            }
          ];
          deferred.resolve(mockCards);
        });
        return deferred.promise;
      };
    }]);
})();