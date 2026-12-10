(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',function(){
return{restrict:'E',scope:{label:'@',value:'=',icon:'@'},template:'<div class="kpi-card">'+
'<div class="kpi-icon">{{icon}}</div>'+
'<div class="kpi-value">${{value | number:2}}</div>'+
'<div class="kpi-label">{{label}}</div>'+
'</div>'};
});
})();