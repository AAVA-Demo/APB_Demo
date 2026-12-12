(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',[function(){
return{restrict:'E',scope:{label:'@',value:'=',icon:'@',colorClass:'@'},template:'<div class="kpi-card" ng-class="colorClass"><div class="kpi-icon"><i class="glyphicon" ng-class="icon"></i></div><div class="kpi-content"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{value | customCurrency}}</div></div></div>'};
}]);
})();