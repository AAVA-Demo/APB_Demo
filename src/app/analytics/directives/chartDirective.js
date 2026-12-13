(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('analyticsChart',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@',chartTitle:'@'},template:'<div class="chart-container"><h4>{{chartTitle}}</h4><canvas id="{{chartId}}"></canvas></div>',link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);var canvas=element.find('canvas')[0];var ctx=canvas.getContext('2d');var chart=null;function renderChart(){
if(chart){chart.destroy();}
if(!scope.chartData||scope.chartData.length===0)return;var config={type:scope.chartType||'bar',data:{},options:{responsive:true,maintainAspectRatio:true}};if(scope.chartType==='pie'||scope.chartType==='doughnut'){
config.data={labels:scope.chartData.map(function(d){return d.category;}),datasets:[{data:scope.chartData.map(function(d){return d.totalSpend;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]};}else if(scope.chartType==='line'){
config.data={labels:scope.chartData.map(function(d){return d.month;}),datasets:[{label:'Monthly Spend',data:scope.chartData.map(function(d){return d.totalSpend;}),borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]};}else{
config.data={labels:scope.chartData.map(function(d){return d.category||d.month;}),datasets:[{label:'Spend',data:scope.chartData.map(function(d){return d.totalSpend;}),backgroundColor:'#36A2EB'}]};}
chart=new Chart(ctx,config);}
scope.$watch('chartData',function(newVal){
if(newVal){renderChart();}},true);scope.$on('$destroy',function(){
if(chart){chart.destroy();}});}};}]);
})();