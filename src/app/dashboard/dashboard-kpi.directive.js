(function(){
'use strict';
angular.module('creditCardDashboard').directive('dashboardKpi',[function(){
return{
restrict:'E',
scope:{kpiValue:'=',kpiLabel:'@',iconClass:'@'},
template:'<div class="kpi-card"><div class="kpi-icon"><span class="glyphicon" ng-class="iconClass"></span></div><div class="kpi-value">{{kpiValue|currency}}</div><div class="kpi-label">{{kpiLabel}}</div></div>'
};
}]);
})();