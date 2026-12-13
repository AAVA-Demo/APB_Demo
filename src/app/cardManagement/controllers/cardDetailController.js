(function() {
  'use strict';
  angular.module('cardManagement').controller('CardDetailController', ['creditCardService', 'transactionService', '$stateParams', '$scope', '$q', function(creditCardService, transactionService, $stateParams, $scope, $q) {
    var vm = this;
    vm.card = null;
    vm.spendData = null;
    vm.loading = true;
    vm.error = null;
    var cardId = $stateParams.cardId;
    $q.all([
      creditCardService.getCardById(cardId),
      transactionService.getCardSpend(cardId)
    ]).then(function(results) {
      vm.card = results[0];
      vm.spendData = results[1];
      vm.loading = false;
    }).catch(function(err) {
      vm.error = 'Failed to load card details';
      vm.loading = false;
    });
  }]);
  angular.module('cardManagement').controller('CardDetailController').$inject = ['creditCardService', 'transactionService', '$stateParams', '$scope', '$q'];
})();