(function(){
'use strict';
angular.module('spendingAnalytics').directive('spendingChart',['$timeout',function($timeout){
return{restrict:'E',scope:{data:'=',chartType:'@'},template:'<canvas id="spendingChart" width="400" height="200"></canvas>',link:function(scope,element,attrs){
var canvas=element.find('canvas')[0];
var ctx=canvas.getContext('2d');
var chartInstance=null;
function renderChart(){
if(chartInstance){
chartInstance.destroy();
}
if(!scope.data)return;
var chartData,chartConfig;
if(scope.chartType==='category'){
var categories=scope.data.categorySpending.map(function(c){return c.category;});
var amounts=scope.data.categorySpending.map(function(c){return c.amount;});
chartData={labels:categories,datasets:[{label:'Spending by Category',data:amounts,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]};
chartConfig={type:'pie',data:chartData,options:{responsive:true,maintainAspectRatio:false}};
}else if(scope.chartType==='monthly'){
var months=scope.data.monthlyTrends.map(function(m){return m.month;});
var totals=scope.data.monthlyTrends.map(function(m){return m.totalSpend;});
chartData={labels:months,datasets:[{label:'Monthly Spend Trend',data:totals,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]};
chartConfig={type:'line',data:chartData,options:{responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true}}}};
}
chartInstance=new Chart(ctx,chartConfig);
}
scope.$watch('data',function(newVal){
if(newVal){
$timeout(renderChart,100);
}
},true);
scope.$watch('chartType',function(newVal){
if(newVal){
$timeout(renderChart,100);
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