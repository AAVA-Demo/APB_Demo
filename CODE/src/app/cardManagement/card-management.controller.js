(function() {
  'use strict';
  angular.module('app.cardManagement').controller('CardManagementController', ['CardDataFactory', 'AuthService', function(CardDataFactory, AuthService) {
    var vm = this;
    vm.cardList = [];
    vm.selectedCard = null;
    vm.isLoading = true;
    vm.error = null;
    vm.selectCard = function(card) {
      vm.selectedCard = card;
    };
    vm.getStatusClass = function(status) {
      if (!status) return 'status-inactive';
      var s = status.toLowerCase();
      if (s === 'active') return 'status-active';
      if (s === 'inactive' || s === 'blocked' || s === 'expired') return 'status-inactive';
      return 'status-attention';
    };
    AuthService.validateSession().then(function() {
      return CardDataFactory.getCards();
    }).then(function(cards) {
      vm.cardList = cards;
      if (cards.length > 0) {
        vm.selectedCard = cards[0];
      }
      vm.isLoading = false;
    }, function(error) {
      vm.error = 'Failed to load card data';
      vm.isLoading = false;
    });
  }]);
})();