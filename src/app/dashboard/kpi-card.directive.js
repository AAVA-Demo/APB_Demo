(function(){
'use strict';
angular.module('dashboardModule').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{value:'=',label:'@',trend:'@'},
template:'<div class="kpi-card"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{value|currency:"₹":0}}</div><div ng-if="trend" class="kpi-trend">{{trend}}</div></div>'
};
}]);
})();