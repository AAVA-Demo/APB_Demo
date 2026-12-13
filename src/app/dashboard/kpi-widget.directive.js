(function(){
'use strict';
angular.module('creditCardApp').directive('kpiWidget',[function(){
return{
restrict:'E',
scope:{config:'='},
template:'<div class="kpi-card">'+
'<div class="kpi-icon {{config.colorClass}}"><i class="fa {{config.icon}}"></i></div>'+
'<div class="kpi-label">{{config.label}}</div>'+
'<div class="kpi-value {{config.colorClass}}" ng-if="config.format===\'currency\'">{{config.value | currency:"₹":0}}</div>'+
'<div class="kpi-value {{config.colorClass}}" ng-if="config.format!==\'currency\'">{{config.value | number:0}}</div>'+
'</div>'
};
}]);
})();