(function() {
  'use strict';
  angular.module('dashboard.module')
    .directive('creditSummary', ['dashboardService', function(dashboardService) {
      return {
        restrict: 'E',
        scope: {
          kpis: '='
        },
        template: `
          <div class="credit-summary" ng-if="kpis">
            <h3>Credit Health Summary</h3>
            <div class="progress">
              <div class="progress-bar" role="progressbar" 
                   ng-class="{'progress-bar-success': kpis.creditUtilization < 30, 'progress-bar-warning': kpis.creditUtilization >= 30 && kpis.creditUtilization < 70, 'progress-bar-danger': kpis.creditUtilization >= 70}"
                   ng-style="{width: kpis.creditUtilization + '%'}">
                {{kpis.creditUtilization}}% Utilized
              </div>
            </div>
            <p class="text-muted">Managing {{kpis.cardCount}} credit card(s)</p>
          </div>
        `
      };
    }]);
})();