angular.module('analyticsModule').controller('CardSpendController', ['$scope', '$routeParams', 'CardAnalyticsService', function($scope, $routeParams, CardAnalyticsService) {
  var vm = this;
  vm.cardId = $routeParams.cardId;
  vm.cardSpendData = null;
  vm.loading = true;
  vm.error = null;
  function loadCardSpendAnalysis() {
    vm.loading = true;
    CardAnalyticsService.getCardSpendAnalysis(vm.cardId).then(function(data) {
      vm.cardSpendData = data;
      vm.loading = false;
      vm.error = null;
    }).catch(function(error) {
      vm.error = 'Failed to load card spend analysis. Please try again.';
      vm.loading = false;
    });
  }
  loadCardSpendAnalysis();
}]);