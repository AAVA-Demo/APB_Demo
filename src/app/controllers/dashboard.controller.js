angular.module('creditCardApp').controller('dashboardController', ['$scope', 'kpiCalculationService', 'authService', '$interval', function($scope, kpiCalculationService, authService, $interval) {
  $scope.kpis = {monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:null,cardCount:0};
  function loadKPIs() {
    var userId = authService.getUserId();
    kpiCalculationService.calculateKPIs(userId).then(function(data) {
      $scope.kpis = data;
    }, function(error) {
      console.error('Error loading KPIs:', error);
    });
  }
  loadKPIs();
  var refreshInterval = $interval(function() {
    loadKPIs();
  }, 30000);
  $scope.$on('$destroy', function() {
    if (refreshInterval) {
      $interval.cancel(refreshInterval);
    }
  });
}]);