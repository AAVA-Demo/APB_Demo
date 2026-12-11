(function(){
'use strict';
angular.module('creditCardDashboard').directive('kpiDisplay',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',format:'@'},
template:'<div class="kpi-card"><h3>{{label}}</h3><div class="value">{{displayValue}}</div></div>',
link:function(scope){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){
scope.displayValue='$'+(newVal||0).toFixed(2);
}else{
scope.displayValue=newVal||0;
}
});
}
};
}]);
})();