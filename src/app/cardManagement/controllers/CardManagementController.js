(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', '$routeParams', 'CardManagementService', function($scope, $routeParams, CardManagementService) {
      var vm = this;
      vm.portfolio = {};
      vm.selectedCard = null;
      vm.cardAnalysis = null;
      vm.loading = true;
      vm.error = null;
      vm.selectCard = function(cardId) {
        window.location.href = '#!/cards/' + cardId;
      };
      if ($routeParams.cardId) {
        CardManagementService.getCardSpendAnalysis($routeParams.cardId).then(function(analysis) {
          vm.cardAnalysis = analysis;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
      } else {
        CardManagementService.getCardPortfolio().then(function(portfolio) {
          vm.portfolio = portfolio;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load card portfolio';
          vm.loading = false;
        });
      }
    }]);
})();