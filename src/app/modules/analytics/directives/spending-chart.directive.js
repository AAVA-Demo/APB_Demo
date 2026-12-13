(function(){
'use strict';
angular.module('app.analytics').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{chartId:'@',chartType:'@',chartData:'='},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.$watch('chartData',function(newVal){
if(newVal){
var ctx=document.getElementById(scope.chartId);
if(ctx){
new Chart(ctx,{type:scope.chartType||'line',data:newVal,options:{responsive:true,maintainAspectRatio:false}});
}
}
});
}
};
}]);
})();