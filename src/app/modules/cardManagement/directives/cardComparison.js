(function() {
  'use strict';
  angular.module('cardManagementModule')
    .directive('cardComparison', [function() {
      return {
        restrict: 'E',
        scope: {
          comparison: '='
        },
        template: '<div class="panel panel-info">' +
                  '<div class="panel-heading"><h3 class="panel-title">Card Comparison</h3></div>' +
                  '<div class="panel-body">' +
                  '<table class="table table-bordered">' +
                  '<thead>' +
                  '<tr>' +
                  '<th>Metric</th>' +
                  '<th ng-repeat="card in comparison.cards">{{card.cardType}}</th>' +
                  '</tr>' +
                  '</thead>' +
                  '<tbody>' +
                  '<tr ng-repeat="metric in comparison.metrics">' +
                  '<td><strong>{{metric.metricName}}</strong></td>' +
                  '<td ng-repeat="val in metric.values">${{val | number:0}}</td>' +
                  '</tr>' +
                  '</tbody>' +
                  '</table>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();