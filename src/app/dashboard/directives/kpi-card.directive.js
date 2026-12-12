(function(){
'use strict';
angular.module('app.dashboard').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{kpi:'='},
template:'<div class="kpi-card"><h3>{{kpi.label}}</h3><div class="kpi-value">{{kpi.value | currency:"₹":0}}</div></div>'
};
}]);
})();