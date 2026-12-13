(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@',colorClass:'@'},
template:'<div class="kpi-card">'+
'<div class="kpi-icon {{colorClass}}"><i class="fa {{icon}}"></i></div>'+
'<div class="kpi-label">{{label}}</div>'+
'<div class="kpi-value {{colorClass}}">{{value | currency:"₹":0}}</div>'+
'</div>'
};
}]);
})();