(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('spendingChart',spendingChart);
spendingChart.$inject=[];
function spendingChart(){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartTitle:'@'},
template:'<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
scope.$watch('chartData',function(newData){
if(newData){
renderChart(newData,scope.chartType,scope.chartTitle,scope.canvasId);
}
});
function renderChart(data,type,title,canvasId){
setTimeout(function(){
var ctx=document.getElementById(canvasId);
if(!ctx)return;
var labels=data.map(function(d){return d.month||d.category;});
var values=data.map(function(d){return d.totalSpend;});
new Chart(ctx,{type:type||'bar',data:{labels:labels,datasets:[{label:title||'Spending',data:values,backgroundColor:'rgba(52,152,219,0.6)',borderColor:'rgba(52,152,219,1)',borderWidth:1}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'$'+value.toLocaleString();}}}]}}});
},100);
}
}
};
}
})();