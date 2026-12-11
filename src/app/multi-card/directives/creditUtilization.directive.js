(function() {
  'use strict';
  angular.module('multiCard.module')
    .directive('creditUtilization', ['$filter', creditUtilization]);
  function creditUtilization($filter) {
    return {
      restrict: 'E',
      scope: {
        percentage: '=',
        label: '@'
      },
      template: `
        <div class="credit-utilization">
          <label>{{label}}</label>
          <div class="progress">
            <div class="progress-bar" ng-class="barClass" role="progressbar" 
                 ng-style="{width: percentage + '%'}" 
                 aria-valuenow="{{percentage}}" aria-valuemin="0" aria-valuemax="100">
              {{percentage | number:1}}%
            </div>
          </div>
        </div>
      `,
      link: (scope) => {
        scope.$watch('percentage', (newVal) => {
          if (newVal < 30) {
            scope.barClass = 'progress-bar-success';
          } else if (newVal < 70) {
            scope.barClass = 'progress-bar-warning';
          } else {
            scope.barClass = 'progress-bar-danger';
          }
        });
      }
    };
  }
})();