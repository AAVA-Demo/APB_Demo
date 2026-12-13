(function(){
'use strict';
angular.module('dashboardKpiModule').directive('kpiWidget',[function(){
return{restrict:'E',scope:{icon:'@',label:'@',value:'=',trend:'@'},template:'<div class="kpi-widget"><div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div><div class="kpi-info"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{value|currency}}</div></div></div>'};
}]);
})();