(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardDetailController', ['$scope', '$routeParams', '$location', 'CardService', function($scope, $routeParams, $location, CardService) {
      var vm = this;
      vm.card = null;
      vm.loading = true;
      vm.spendTrends = [];
      function loadCardDetails() {
        vm.loading = true;
        CardService.getCardDetails($routeParams.cardId).then(function(cardData) {
          vm.card = cardData;
          vm.spendTrends = cardData.spendAnalysis || [];
          vm.loading = false;
        }).catch(function(err) {
          console.error('Card detail load error:', err);
          vm.loading = false;
        });
      }
      vm.goBack = function() {
        $location.path('/cards');
      };
      loadCardDetails();
    }]);
})();