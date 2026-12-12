(function(){
'use strict';
angular.module('creditCardApp').directive('kpiDisplay',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@'},
template:'<div class="kpi-tile"><div class="kpi-icon"><i class="glyphicon {{icon}}"></i></div><div class="kpi-content"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{value|currency:"₹"}}</div></div></div>'
};
}]);
})();