(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiCard',kpiCard);
function kpiCard(){
return{restrict:'E',scope:{label:'@',value:'=',format:'@'},template:'<div class="kpi-card"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{displayValue}}</div></div>',link:function(scope){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){scope.displayValue='₹'+(newVal||0).toLocaleString('en-IN');}else{scope.displayValue=(newVal||0).toLocaleString('en-IN');}});
}};
}
})();