(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDetailController', ['$routeParams', 'CardApiService', function($routeParams, CardApiService) {
      var vm = this;
      vm.card = null;
      vm.loading = true;
      vm.error = null;
      vm.cardId = $routeParams.cardId;
      function loadCardDetail() {
        vm.loading = true;
        vm.error = null;
        CardApiService.getCardById(vm.cardId)
          .then(function(card) {
            vm.card = card;
            vm.utilizationPercent = vm.card.creditLimit > 0 ? ((vm.card.outstandingAmount / vm.card.creditLimit) * 100).toFixed(1) : 0;
            vm.loading = false;
          })
          .catch(function(err) {
            vm.error = 'Failed to load card details.';
            vm.loading = false;
            console.error('Card detail load error:', err);
          });
      }
      loadCardDetail();
    }]);
})();