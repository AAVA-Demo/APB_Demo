(function(){
'use strict';
angular.module('analyticsModule').directive('chartDirective',[function(){
return{
restrict:'A',
scope:{chartData:'=',chartType:'@'},
template:'<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData&&newData.labels&&newData.data){
scope.renderChart();
}
},true);
scope.renderChart=function(){
var ctx=document.getElementById(scope.canvasId);
if(!ctx){
setTimeout(function(){scope.renderChart();},100);
return;
}
var chartConfig={
type:scope.chartType||'bar',
data:{
labels:scope.chartData.labels,
datasets:[{
label:'Spending',
data:scope.chartData.data,
backgroundColor:scope.chartType==='pie'?['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']:'rgba(54,162,235,0.6)',
borterColor:'rgba(54,162,235,1)',
borderWidth:1
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:scope.chartType!=='pie'?{yAxes:[{ticks:{beginAtZero:true}}]}:{}
}
};
new Chart(ctx,chartConfig);
};
}
};
}]);
})();