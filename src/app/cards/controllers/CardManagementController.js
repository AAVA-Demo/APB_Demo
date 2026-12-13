(function() {
  'use strict';
  angular.module('cardManagement').controller('CardManagementController', ['CardDataFactory', 'AuthService', '$scope', function(CardDataFactory, AuthService, $scope) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    function init() {
      var session = AuthService.getUserSession();
      if (session && session.userId) {
        CardDataFactory.fetchUserCards(session.userId).then(function(cards) {
          vm.cards = cards;
          vm.selectedCard = cards.find(function(c) { return c.isDefault; }) || cards[0];
          vm.loading = false;
        }).catch(function(err) {
          vm.loading = false;
          console.error('Error loading cards:', err);
        });
      }
    }
    vm.selectCard = function(card) {
      vm.selectedCard = card;
    };
    init();
  }]);
})();