(function() {
  'use strict';
  angular.module('cardManagementModule').controller('CardListController', ['CardService', '$scope', '$location', function(CardService, $scope, $location) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.init = function() {
      vm.loadCards('user123');
    };
    vm.loadCards = function(userId) {
      vm.loading = true;
      CardService.getAllCards(userId).then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }, function(error) {
        vm.loading = false;
      });
    };
    vm.selectCard = function(card) {
      CardService.selectCard(card);
      $location.path('/cards/' + card.cardId);
    };
    vm.init();
  }]);
})();