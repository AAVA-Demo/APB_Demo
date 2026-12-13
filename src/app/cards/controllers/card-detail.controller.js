(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDetailController', ['$scope', '$routeParams', 'CardRepositoryService', CardDetailController]);
  function CardDetailController($scope, $routeParams, CardRepositoryService) {
    const vm = this;
    vm.card = null;
    vm.loading = true;
    vm.error = null;
    const cardId = $routeParams.cardId;
    function init() {
      CardRepositoryService.getCardById(cardId)
        .then(function(card) {
          vm.card = card;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
    }
    init();
  }
})();