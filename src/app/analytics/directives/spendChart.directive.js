(function(){
'use strict';
angular.module('analytics.module').directive('spendChart',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@',chartTitle:'@'},template:'<div><h4>{{::chartTitle}}</h4><canvas id="{{canvasId}}" width="400" height="200"></canvas></div>',link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData){
var ctx=document.getElementById(scope.canvasId).getContext('2d');
var chartConfig={type:scope.chartType||'bar',data:newData,options:{responsive:true,maintainAspectRatio:true}};
new Chart(ctx,chartConfig);
}
});
}};
}]);
})();