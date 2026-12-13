(function(){
'use strict';
angular.module('creditCardApp.dashboard').directive('kpiCard',[function(){
return{
restrict:'E',scope:{title:'=',value:'=',format:'='},template:'<div class="kpi-card"><h3>{{title}}</h3><div class="kpi-value">{{displayValue}}</div></div>',link:function(scope){
scope.$watch('value',function(newVal){
if(scope.format==='currency'){
scope.displayValue='₹'+(newVal||0).toLocaleString('en-IN');
}else{
scope.displayValue=newVal||0;
}
});
}
};
}]);
})();