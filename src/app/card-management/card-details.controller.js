(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('CardDetailsController', CardDetailsController);
  CardDetailsController.$inject = ['$scope', '$routeParams', 'CardDataFactory', 'CardSelectionService'];
  function CardDetailsController($scope, $routeParams, CardDataFactory, CardSelectionService) {
    var vm = this;
    vm.card = null;
    vm.loading = true;
    vm.error = null;
    activate();
    function activate() {
      var cardId = $routeParams.cardId;
      loadCardDetails(cardId);
      $scope.$on('card.selected', function(event, selectedCardId) {
        if (selectedCardId !== cardId) {
          loadCardDetails(selectedCardId);
        }
      });
    }
    function loadCardDetails(cardId) {
      vm.loading = true;
      vm.error = null;
      CardDataFactory.getCardById(cardId)
        .then(function(card) {
          vm.card = card;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details. Please try again.';
          vm.loading = false;
        });
    }
  }
})();