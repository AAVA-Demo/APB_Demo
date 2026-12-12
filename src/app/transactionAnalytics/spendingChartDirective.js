(function(){
'use strict';
angular.module('creditCardApp.transactionAnalytics').directive('spendingChart',function(){
return{restrict:'E',scope:{categoryData:'=',trendData:'='},template:'<div class="row"><div class="col-md-6"><canvas id="spendingPieChart" class="chart chart-doughnut" chart-data="pieData" chart-labels="pieLabels"></canvas></div><div class="col-md-6"><canvas id="trendLineChart" class="chart chart-line" chart-data="lineData" chart-labels="lineLabels" chart-series="lineSeries"></canvas></div></div>',link:function(scope,element,attrs){
scope.$watch('categoryData',function(newData){
if(newData&&newData.length>0){
scope.pieLabels=newData.map(function(item){return item.category;});
scope.pieData=newData.map(function(item){return item.totalAmount;});}});
scope.$watch('trendData',function(newData){
if(newData&&newData.length>0){
scope.lineLabels=newData.map(function(item){return item.month;});
scope.lineData=[newData.map(function(item){return item.totalSpend;})];
scope.lineSeries=['Total Spend'];}});}};});
})();