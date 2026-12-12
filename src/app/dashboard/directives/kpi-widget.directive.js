(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiWidget',kpiWidget);
kpiWidget.$inject=['$filter'];
function kpiWidget($filter){
return{
restrict:'E',
scope:{title:'@',value:'=',type:'@'},
template:'<div class="kpi-card"><div class="kpi-title">{{title}}</div><div class="kpi-value">{{formattedValue}}</div></div>',
link:function(scope,element,attrs){
scope.$watch('value',function(newVal){
if(scope.type==='currency'){
scope.formattedValue=$filter('currency')(newVal,'$',0);
}else if(scope.type==='number'){
scope.formattedValue=$filter('number')(newVal,0);
}else{
scope.formattedValue=newVal;
}
});
}
};
}
})();