(function(){
'use strict';
angular.module('creditCardApp.dashboard').directive('kpiWidget',[function(){
return{
restrict:'E',
scope:{label:'@',value:'=',format:'@'},
template:'<div class="kpi-card"><div class="kpi-value">{{displayValue}}</div><div class="kpi-label">{{label}}</div></div>',
link:function(scope){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){
scope.displayValue='$'+(newVal||0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g,',');
}else{
scope.displayValue=(newVal||0).toFixed(2);
}
});
}
};
}]);
})();