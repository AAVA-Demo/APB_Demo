(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<div class="chart-container"><canvas id="{{chartId}}" class="chart"></canvas></div>',link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData){renderChart(newData);}
});
function renderChart(data){
var ctx=document.getElementById(scope.chartId);
if(!ctx)return;
var chartType=scope.chartType||'pie';
new Chart(ctx,{type:chartType,data:data,options:{responsive:true,maintainAspectRatio:false}});
}
}};
}]);
})();