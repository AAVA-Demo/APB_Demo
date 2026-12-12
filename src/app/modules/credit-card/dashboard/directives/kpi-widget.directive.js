(function(){
'use strict';
angular.module('creditCard.dashboard').directive('ccKpiWidget',['$filter',function($filter){
return{restrict:'E',scope:{kpi:'='},template:'<div class="kpi-widget"><div class="kpi-icon"><i class="fa {{kpi.icon}} fa-3x"></i></div><div class="kpi-content"><h4>{{kpi.label}}</h4><h2>{{kpi.value | currency:"$":0}}</h2><span class="kpi-trend" ng-class="{\"text-success\":kpi.trend===\"up\",\"text-danger\":kpi.trend===\"down\"}"><i class="fa" ng-class="{\"fa-arrow-up\":kpi.trend===\"up\",\"fa-arrow-down\":kpi.trend===\"down\"}"></i></span></div></div>'};
}]);
})();