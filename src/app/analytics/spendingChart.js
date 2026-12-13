(function(){
'use strict';
angular.module('creditCardApp')
.directive('spendingChart',[function(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'='},
template:'<canvas id="{{chartId}}" width="400" height="300"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chartInstance=null;
var renderChart=function(){
if(!scope.chartData||scope.chartData.length===0)return;
if(chartInstance){
chartInstance.destroy();
}
setTimeout(function(){
ctx=document.getElementById(scope.chartId);
if(!ctx)return;
var labels,data,backgroundColor;
if(scope.chartType==='pie'){
labels=scope.chartData.map(function(item){return item.category;});
data=scope.chartData.map(function(item){return item.totalAmount;});
backgroundColor=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chartInstance=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:backgroundColor}]},options:{responsive:true,maintainAspectRatio:false}});
}else if(scope.chartType==='line'){
labels=scope.chartData.map(function(item){return item.month;});
data=scope.chartData.map(function(item){return item.totalSpend;});
chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',fill:false}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
},100);
};
scope.$watch('chartData',function(newVal){
if(newVal){
renderChart();
}
},true);
scope.$on('updateChart',function(event,data){
scope.chartData=data;
renderChart();
});
}
};
}]);
})();