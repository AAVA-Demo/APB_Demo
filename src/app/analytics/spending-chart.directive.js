(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendingChart',function(){
return{
restrict:'E',
scope:{
chartData:'=',
chartType:'@',
chartTitle:'@'
},
template:'<div><h4>{{chartTitle}}</h4><canvas id="{{canvasId}}" width="400" height="200"></canvas></div>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData){
var ctx=document.getElementById(scope.canvasId);
if(ctx){
var chartConfig={
type:scope.chartType||'pie',
data:newData,
options:{
responsive:true,
maintainAspectRatio:false,
legend:{position:'right'}
}
};
new Chart(ctx.getContext('2d'),chartConfig);
}
}
});
}
};
});
})();