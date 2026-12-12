(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('categoryChart',function(){
return{restrict:'E',scope:{data:'='},template:'<canvas id="categoryChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>',link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
scope.chartLabels=newData.map(function(item){return item.category;});
scope.chartData=newData.map(function(item){return item.totalAmount;});
scope.chartOptions={responsive:true,maintainAspectRatio:false};}});}};});
})();