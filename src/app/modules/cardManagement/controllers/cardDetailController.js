(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('cardDetailController', ['$scope', '$routeParams', 'cardRepositoryFactory', 'cardAnalyticsService', function($scope, $routeParams, cardRepositoryFactory, cardAnalyticsService) {
      var vm = this;
      vm.loading = true;
      vm.card = null;
      vm.analysis = null;
      vm.init = function() {
        var cardId = $routeParams.cardId;
        cardRepositoryFactory.getCardById(cardId)
          .then(function(card) {
            vm.card = card;
            return cardAnalyticsService.getCardAnalysis(cardId);
          })
          .then(function(analysis) {
            vm.analysis = analysis;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function() {
            vm.loading = false;
            vm.error = 'Failed to load card details';
            $scope.$apply();
          });
      };
      vm.init();
    }]);
})();