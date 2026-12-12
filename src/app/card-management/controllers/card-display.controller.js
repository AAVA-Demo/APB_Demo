(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardDisplayController', CardDisplayController);
  CardDisplayController.$inject = ['$routeParams', 'CardRepositoryService'];
  function CardDisplayController($routeParams, CardRepositoryService) {
    var vm = this;
    vm.card = null;
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      var cardId = $routeParams.cardId;
      CardRepositoryService.getCardById(cardId)
        .then(function(card) {
          vm.card = card;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details.';
          vm.loading = false;
        });
    };
    vm.init();
  }
})();