(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',[function(){
return {
restrict:'E',
scope:{
label:'@',
value:'=',
format:'@'
},
template:'<div class="kpi-card"><h3>{{label}}</h3><div class="value">{{formattedValue}}</div></div>',
link:function(scope,element,attrs){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){
scope.formattedValue='$'+(newVal||0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
}else{
scope.formattedValue=(newVal||0).toString();
}
});
}
};
}]);
})();