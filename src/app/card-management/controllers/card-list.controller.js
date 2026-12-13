(function() {
  'use strict';
  angular.module('creditCardManagementModule')
    .controller('CardListController', ['CardManagementService', '$location', function(CardManagementService, $location) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCardId = null;
      vm.loadCards = function() {
        vm.loading = true;
        vm.error = null;
        CardManagementService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards. Using mock data.';
            vm.loading = false;
            vm.cards = [
              {
                cardId: 'CARD001',
                cardNumber: '**** **** **** 1234',
                cardType: 'VISA',
                cardHolderName: 'John Doe',
                creditLimit: 50000,
                availableCredit: 42000,
                outstandingAmount: 8000,
                status: 'ACTIVE',
                expiryDate: '12/25',
                monthlySpend: 5200
              },
              {
                cardId: 'CARD002',
                cardNumber: '**** **** **** 5678',
                cardType: 'MasterCard',
                cardHolderName: 'John Doe',
                creditLimit: 100000,
                availableCredit: 83500,
                outstandingAmount: 16500,
                status: 'ACTIVE',
                expiryDate: '06/26',
                monthlySpend: 7250
              }
            ];
          });
      };
      vm.selectCard = function(cardId) {
        vm.selectedCardId = cardId;
        $location.path('/cards/' + cardId);
      };
      vm.loadCards();
    }]);
})();