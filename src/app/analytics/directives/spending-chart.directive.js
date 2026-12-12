(function(){
'use strict';
angular.module('creditCard.analytics').directive('spendingChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{data:'<',chartType:'@',title:'@'},
template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
link:function(scope,element){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
function renderChart(){
if(!scope.data)return;
$timeout(function(){
const canvas=document.getElementById(scope.chartId);
if(!canvas)return;
const ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
let chartConfig={};
if(scope.chartType==='bar'){
chartConfig={type:'bar',data:{labels:scope.data.map(function(d){return d.category||d.month;}),datasets:[{label:scope.title||'Spending',data:scope.data.map(function(d){return d.amount;}),backgroundColor:'rgba(54,162,235,0.6)',borderColor:'rgba(54,162,235,1)',borderWidth:1}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}};
}else if(scope.chartType==='pie'){
chartConfig={type:'pie',data:{labels:scope.data.map(function(d){return d.category;}),datasets:[{data:scope.data.map(function(d){return d.amount;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}};
}else if(scope.chartType==='line'){
chartConfig={type:'line',data:{labels:scope.data.map(function(d){return d.month;}),datasets:[{label:scope.title||'Monthly Trend',data:scope.data.map(function(d){return d.totalSpend;}),borderColor:'rgba(75,192,192,1)',backgroundColor:'rgba(75,192,192,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}};
}
chartInstance=new Chart(ctx,chartConfig);
},100);
}
scope.$watch('data',function(newVal){
if(newVal)renderChart();
},true);
scope.$on('analyticsUpdated',function(event,data){
if(scope.chartType==='bar'&&data.categoryBreakdown){
scope.data=data.categoryBreakdown;
renderChart();
}else if(scope.chartType==='line'&&data.monthlyTrends){
scope.data=data.monthlyTrends;
renderChart();
}
});
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();