(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardDataService', ['ApiService', '$q', function(ApiService, $q) {
      this.getAllCards = function() {
        return ApiService.get('/api/cards/user')
          .catch(function(error) {
            return $q.resolve({
              cards: [
                {
                  cardId: 'card-001',
                  cardNumber: '**** **** **** 1234',
                  cardType: 'Visa',
                  creditLimit: 20000,
                  availableCredit: 15000,
                  outstandingAmount: 5000,
                  status: 'Active',
                  expiryDate: '12/26',
                  monthlySpend: 3200
                },
                {
                  cardId: 'card-002',
                  cardNumber: '**** **** **** 5678',
                  cardType: 'MasterCard',
                  creditLimit: 15000,
                  availableCredit: 8500,
                  outstandingAmount: 6500,
                  status: 'Active',
                  expiryDate: '08/25',
                  monthlySpend: 4100
                },
                {
                  cardId: 'card-003',
                  cardNumber: '**** **** **** 9012',
                  cardType: 'Amex',
                  creditLimit: 15000,
                  availableCredit: 9049.25,
                  outstandingAmount: 5950.75,
                  status: 'Active',
                  expiryDate: '03/27',
                  monthlySpend: 5150.75
                }
              ],
              totalCards: 3
            });
          });
      };
      this.getCardById = function(cardId) {
        return ApiService.get('/api/cards/' + cardId)
          .catch(function(error) {
            return $q.resolve({
              cardId: cardId,
              cardNumber: '**** **** **** 1234',
              cardType: 'Visa',
              creditLimit: 20000,
              availableCredit: 15000,
              outstandingAmount: 5000,
              status: 'Active',
              expiryDate: '12/26',
              monthlySpend: 3200
            });
          });
      };
    }]);
})();