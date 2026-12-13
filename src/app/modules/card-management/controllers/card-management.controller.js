(function() {
  'use strict';
  angular.module('creditCard.management').controller('CardManagementController', ['$scope', 'CardDataService', 'AuthService', function($scope, CardDataService, AuthService) {
    var vm = this;
    vm.cards = [];
    vm.filteredCards = [];
    vm.selectedCard = null;
    vm.filterCriteria = { cardType: '', issuer: '' };
    vm.loading = true;
    vm.error = null;
    vm.selectCard = selectCard;
    vm.applyFilter = applyFilter;
    activate();
    function activate() {
      if (!AuthService.validateSession()) {
        vm.error = 'Session expired. Please login again.';
        return;
      }
      loadCards();
    }
    function loadCards() {
      vm.loading = true;
      CardDataService.getCards().then(function(cards) {
        vm.cards = cards;
        vm.filteredCards = cards;
        vm.loading = false;
        vm.error = null;
      }).catch(function(error) {
        vm.error = 'Failed to load credit cards';
        vm.loading = false;
      });
    }
    function selectCard(card) {
      vm.selectedCard = card;
    }
    function applyFilter() {
      vm.filteredCards = vm.cards.filter(function(card) {
        var matchType = !vm.filterCriteria.cardType || card.cardType === vm.filterCriteria.cardType;
        var matchIssuer = !vm.filterCriteria.issuer || card.issuer === vm.filterCriteria.issuer;
        return matchType && matchIssuer;
      });
    }
  }]);
})();