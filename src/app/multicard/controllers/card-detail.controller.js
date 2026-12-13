(function() {
  'use strict';
  angular.module('app.multicard').controller('CardDetailController', ['MultiCardService', '$routeParams', '$scope', function(MultiCardService, $routeParams, $scope) {
    var vm = this;
    vm.card = null;
    vm.loading = true;
    vm.error = null;
    function init() {
      var cardId = $routeParams.cardId;
      vm.loading = true;
      MultiCardService.getCardDetails(cardId).then(function(card) {
        vm.card = card;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load card details';
        vm.loading = false;
      });
    }
    init();
  }]);
})();