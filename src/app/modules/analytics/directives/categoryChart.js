(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',categoryChart);
function categoryChart(){
return{restrict:'E',scope:{labels:'=',data:'=',colors:'=',onSelect:'&'},template:'<canvas id="categoryPieChart" class="chart chart-pie" chart-data="data" chart-labels="labels" chart-colors="colors" chart-options="options" chart-click="handleClick"></canvas>',link:function(scope,element,attrs){
scope.options={responsive:true,maintainAspectRatio:true,legend:{display:true,position:'bottom'}};
scope.handleClick=function(points,evt){
if(points.length>0){
var index=points[0]._index;
var category=scope.labels[index];
if(scope.onSelect){
scope.onSelect({category:category});}}};}};}
})();