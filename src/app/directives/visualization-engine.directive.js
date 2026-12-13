(function(){
'use strict';
angular.module('creditCardApp').directive('visualizationEngine',[function(){
return{
restrict:'E',
scope:{
chartType:'@',
chartData:'=',
chartOptions:'='
},
template:'<canvas id="{{canvasId}}" width="400" height="300"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newVal){
if(newVal){
var ctx=document.getElementById(scope.canvasId);
if(ctx){
new Chart(ctx,{
type:scope.chartType||'bar',
data:newVal,
options:scope.chartOptions||{responsive:true}
});
}
}
});
}
};
}]);
})();