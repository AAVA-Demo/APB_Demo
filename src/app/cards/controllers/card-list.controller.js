(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardListController', ['$scope', '$state', 'CardService', function($scope, $state, CardService) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.newCard = {};
    vm.showRegistrationForm = false;
    vm.loadCards = function() {
      CardService.getAllCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(error) {
        console.error('Error loading cards:', error);
        vm.loading = false;
      });
    };
    vm.selectCard = function(cardId) {
      $state.go('cardDetail', { cardId: cardId });
    };
    vm.toggleRegistrationForm = function() {
      vm.showRegistrationForm = !vm.showRegistrationForm;
    };
    vm.registerNewCard = function() {
      if (!vm.newCard.cardNumber || !vm.newCard.cardType || !vm.newCard.creditLimit) {
        alert('Please fill all required fields');
        return;
      }
      var maskedNumber = '**** **** **** ' + vm.newCard.cardNumber.slice(-4);
      var cardData = {
        cardNumber: maskedNumber,
        cardType: vm.newCard.cardType,
        cardHolderName: vm.newCard.cardHolderName || 'John Doe',
        creditLimit: parseFloat(vm.newCard.creditLimit),
        currentBalance: 0,
        availableCredit: parseFloat(vm.newCard.creditLimit),
        outstandingAmount: 0,
        monthlySpend: 0,
        dueDate: new Date(),
        issuerBank: vm.newCard.issuerBank || 'Unknown Bank'
      };
      CardService.registerCard(cardData).then(function(newCard) {
        vm.cards.push(newCard);
        vm.newCard = {};
        vm.showRegistrationForm = false;
        alert('Card registered successfully!');
      }).catch(function(error) {
        console.error('Error registering card:', error);
        alert('Failed to register card');
      });
    };
    vm.loadCards();
  }]);
})();