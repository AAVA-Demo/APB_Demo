(function(){
'use strict';
angular.module('creditCard.analytics').directive('spendingChart',['ChartFactory','$timeout',function(ChartFactory,$timeout){
return{restrict:'E',scope:{data:'<'},template:'<canvas id="spendingChart" width="400" height="300"></canvas>',link:function(scope,element,attrs){
let chartInstance=null;
scope.$on('analyticsLoaded',function(event,analytics){
$timeout(function(){
if(chartInstance){
chartInstance.destroy();
}
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
const categoryData=analytics.categorySpending;
const labels=categoryData.map(function(c){return c.category;});
const amounts=categoryData.map(function(c){return c.amount;});
chartInstance=ChartFactory.createPieChart(ctx,labels,amounts,'Category-wise Spending');
},100);
});
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}};
}]).directive('trendChart',['ChartFactory','$timeout',function(ChartFactory,$timeout){
return{restrict:'E',scope:{data:'<'},template:'<canvas id="trendChart" width="400" height="300"></canvas>',link:function(scope,element,attrs){
let chartInstance=null;
scope.$on('analyticsLoaded',function(event,analytics){
$timeout(function(){
if(chartInstance){
chartInstance.destroy();
}
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
const monthlyData=analytics.monthlyTrends;
const labels=monthlyData.map(function(m){return m.month;});
const amounts=monthlyData.map(function(m){return m.totalSpend;});
chartInstance=ChartFactory.createLineChart(ctx,labels,amounts,'Monthly Spend Trends');
},100);
});
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}};
}]);
})();