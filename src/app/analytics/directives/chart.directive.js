(function(){
'use strict';
angular.module('transactionAnalytics').directive('chartDirective',function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartLabels:'='},
template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chart=null;
scope.$watch('chartData',function(newVal){
if(newVal){
scope.renderChart();
}
},true);
scope.renderChart=function(){
if(!scope.chartData||scope.chartData.length===0)return;
if(chart){
chart.destroy();
}
var canvas=element.find('canvas')[0];
if(!canvas)return;
ctx=canvas.getContext('2d');
var chartConfig={
type:scope.chartType||'bar',
data:{
labels:scope.chartLabels||[],
datasets:[{
label:'Spending',
data:scope.chartData,
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{responsive:true,maintainAspectRatio:false}
};
chart=new Chart(ctx,chartConfig);
};
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
});
})();