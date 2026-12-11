(function(){
'use strict';
angular.module('dashboard')
.directive('kpiWidget',function(){
return{
restrict:'E',
scope:{label:'@',value:'=',icon:'@'},
template:'<div class="kpi-card">'+
'<div class="kpi-value">{{value|currency}}</div>'+
'<div class="kpi-label"><i class="glyphicon {{icon}}"></i> {{label}}</div>'+
'</div>'
};
});
})();