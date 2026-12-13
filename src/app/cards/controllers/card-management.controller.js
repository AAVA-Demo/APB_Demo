(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', '$location', 'CardRepositoryService', CardManagementController]);
  function CardManagementController($scope, $location, CardRepositoryService) {
    const vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectCard = selectCard;
    function init() {
      CardRepositoryService.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
    }
    function selectCard(cardId) {
      $location.path('/cards/' + cardId);
    }
    init();
  }
})();