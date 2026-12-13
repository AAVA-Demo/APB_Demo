(function(){
'use strict';
angular.module('spendingInsightsModule').directive('insightsChart',['$timeout',function($timeout){
return{restrict:'E',scope:{data:'=',chartType:'@'},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var chart=null;
scope.$watch('data',function(newData){
if(!newData){return;}
$timeout(function(){
if(chart){chart.destroy();}
var ctx=canvas.getContext('2d');
if(scope.chartType==='category'){
var labels=newData.categoryInsights.map(function(c){return c.category;});
var values=newData.categoryInsights.map(function(c){return c.totalSpend;});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true}});}else if(scope.chartType==='trend'){
var trendLabels=newData.monthlyTrends.map(function(m){return m.month;});
var trendValues=newData.monthlyTrends.map(function(m){return m.totalSpend;});
chart=new Chart(ctx,{type:'bar',data:{labels:trendLabels,datasets:[{label:'Monthly Spend',data:trendValues,backgroundColor:'#36A2EB'}]},options:{responsive:true}});}},100);});}};}
]);
})();