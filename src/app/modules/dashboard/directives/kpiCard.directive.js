(function(){
'use strict';
angular.module('dashboard.module').directive('kpiCard',function(){
return{restrict:'E',scope:{kpi:'='},template:'<div class="kpi-card"><h3><span class="glyphicon" ng-class="kpi.icon"></span> {{kpi.label}}</h3><div class="value">{{kpi.formattedValue}}</div></div>'};
});
})();