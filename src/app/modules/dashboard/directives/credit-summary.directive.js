(function(){'use strict';angular.module('dashboard.module').directive('creditSummary',['KpiAggregationService',function(KpiAggregationService){return{restrict:'E',scope:{kpis:'='},template:'<div class="credit-summary-panel">'+
'<h4>Credit Summary</h4>'+
'<div class="row">'+
'<div class="col-xs-6"><strong>Total Cards:</strong> {{kpis.totalCards}}</div>'+
'<div class="col-xs-6"><strong>Last Updated:</strong> {{kpis.lastUpdated | date:"short"}}</div>'+
'</div>'+
'</div>'};}]);})();