(function(){
'use strict';
angular.module('analyticsModule')
.directive('spendingChart',[function(){
return{
restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
scope.$on('renderCharts',function(event,data){
if(chartInstance){
chartInstance.destroy();
}
const ctx=document.getElementById(scope.chartId);
if(!ctx){
return;
}
if(scope.chartType==='category'&&data.categorySpends){
const labels=data.categorySpends.map(function(c){return c.category;});
const values=data.categorySpends.map(function(c){return c.totalAmount;});
chartInstance=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
}else if(scope.chartType==='trend'&&data.monthlyTrends){
const labels=data.monthlyTrends.map(function(m){return m.month;});
const values=data.monthlyTrends.map(function(m){return m.totalSpend;});
chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',fill:false}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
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