(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',function(){
return{
restrict:'E',scope:{data:'=',type:'@'},template:'<canvas id="{{chartId}}" width="400" height="200"></canvas>',link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$on('analyticsDataLoaded',function(event,data){
if(scope.type==='category'&&data.categorySpending){
var ctx=document.getElementById(scope.chartId);
if(ctx){
if(chart)chart.destroy();
var labels=data.categorySpending.map(function(c){return c.category;});
var amounts=data.categorySpending.map(function(c){return c.totalAmount;});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:amounts,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false,legend:{position:'bottom'}}});
}
}else if(scope.type==='trend'&&data.monthlyTrends){
var ctx=document.getElementById(scope.chartId);
if(ctx){
if(chart)chart.destroy();
var labels=data.monthlyTrends.map(function(t){return t.month;});
var amounts=data.monthlyTrends.map(function(t){return t.totalSpend;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:amounts,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'$'+value.toFixed(0);}}}]}}});
}
}
});
scope.$on('$destroy',function(){
if(chart)chart.destroy();
});
}
};
});
})();