angular.module('dashboardModule').directive('creditCardList', [function() {
  return {
    restrict: 'E',
    scope: {
      cards: '='
    },
    templateUrl: 'src/app/dashboard/directives/credit-card-list.template.html',
    link: function(scope) {
      scope.getCardClass = function(card) {
        var utilization = parseFloat(card.utilizationPercentage);
        if (utilization >= 80) return 'panel-danger';
        if (utilization >= 50) return 'panel-warning';
        return 'panel-success';
      };
    }
  };
}]);