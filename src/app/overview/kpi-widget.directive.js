(function(){
'use strict';
angular.module('creditCard.overview').directive('kpiWidget',kpiWidget);
kpiWidget.$inject=['$animate','$filter'];
function kpiWidget($animate,$filter){
return{restrict:'E',scope:{label:'@',value:'=',format:'@'},template:'<div class="kpi-card"><div class="kpi-label">{{label}}</div><div class="kpi-value" ng-class="animClass">{{displayValue}}</div></div>',link:function(scope,element){
scope.$watch('value',function(newVal,oldVal){
if(newVal!==oldVal){scope.animClass='animated';setTimeout(()=>scope.$apply(()=>scope.animClass=''),300);}
if(scope.format==='currency'){scope.displayValue='₹'+(newVal||0).toLocaleString('en-IN');}else{scope.displayValue=(newVal||0).toLocaleString('en-IN');}});
}};
}
})();