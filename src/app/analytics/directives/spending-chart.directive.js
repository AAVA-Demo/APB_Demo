(function(){
'use strict';
angular.module('creditCard.analytics').directive('spendingChart',['$timeout',function($timeout){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<canvas id="{{canvasId}}" width="400" height="200"></canvas>',link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$watch('chartData',function(newData){
if(newData){
$timeout(function(){
renderChart(newData);
},100);
}
});
function renderChart(data){
var canvas=document.getElementById(scope.canvasId);
if(!canvas)return;
var ctx=canvas.getContext('2d');
if(chart){
chart.destroy();
}
if(scope.chartType==='pie'){
chart=new Chart(ctx,{type:'pie',data:{labels:data.categoryLabels,datasets:[{data:data.categoryValues,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
}else if(scope.chartType==='line'){
chart=new Chart(ctx,{type:'line',data:{labels:data.monthlyLabels,datasets:[{label:'Monthly Spend',data:data.monthlyValues,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true}}}});
}
}
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}};
}]);
})();