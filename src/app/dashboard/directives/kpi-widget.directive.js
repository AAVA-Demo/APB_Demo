(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiWidget',function(){
return{restrict:'E',scope:{metric:'='},template:'<div class="kpi-widget panel panel-default"><div class="panel-body"><div class="row"><div class="col-xs-3"><span class="glyphicon {{metric.icon}} kpi-icon"></span></div><div class="col-xs-9 text-right"><div class="kpi-label">{{metric.label}}</div><div class="kpi-value" ng-class="{\"text-success\":metric.trend===\"up\",\"text-danger\":metric.trend===\"down\"}">{{metric.formattedValue}}</div></div></div></div></div>'};
});
})();