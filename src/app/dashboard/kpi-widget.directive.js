(function(){
'use strict';
angular.module('dashboardModule').directive('kpiWidget',[function(){
return{restrict:'E',scope:{label:'@',value:'=',icon:'@',trend:'@'},template:'<div class="kpi-widget"><div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div><div class="kpi-content"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{value|currency:"₹":0}}</div><div class="kpi-trend" ng-if="trend"><span class="{{trend}}">{{trend}}</span></div></div></div>'};
}]);
})();