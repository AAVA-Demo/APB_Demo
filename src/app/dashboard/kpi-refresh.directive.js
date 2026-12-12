(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('kpiRefresh', ['DataAggregationService', '$interval', function(DataAggregationService, $interval) {
      return {
        restrict: 'A',
        scope: {
          userId: '=',
          onRefresh: '&'
        },
        link: function(scope, element, attrs) {
          var refreshing = false;
          element.on('click', function() {
            if (refreshing) return;
            refreshing = true;
            element.addClass('disabled');
            element.html('<span class="glyphicon glyphicon-refresh glyphicon-refresh-animate"></span> Refreshing...');
            DataAggregationService.getConsolidatedData(scope.userId)
              .then(function(kpis) {
                scope.onRefresh({kpis: kpis});
                element.removeClass('disabled');
                element.html('<span class="glyphicon glyphicon-refresh"></span> Refresh');
                refreshing = false;
              })
              .catch(function(error) {
                element.removeClass('disabled');
                element.html('<span class="glyphicon glyphicon-refresh"></span> Refresh');
                refreshing = false;
              });
          });
        }
      };
    }]);
})();