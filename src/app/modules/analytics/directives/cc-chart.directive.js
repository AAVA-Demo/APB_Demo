(function(){
'use strict';
angular.module('creditCardApp.analytics')
.directive('ccChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',onSegmentClick:'&'},
template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var chartInstance=null;
function renderChart(){
if(!scope.chartData||scope.chartData.length===0)return;
var canvas=document.getElementById(scope.chartId);
if(!canvas)return;
var ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
var labels=scope.chartData.map(function(d){return d.category||d.month;});
var data=scope.chartData.map(function(d){return d.totalAmount||d.totalSpend;});
var config={
type:scope.chartType||'pie',
data:{
labels:labels,
datasets:[{
data:data,
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{
responsive:true,
maintainAspectRatio:false,
onClick:function(evt,item){
if(item&&item.length>0){
var index=item[0]._index;
var category=labels[index];
scope.$apply(function(){
scope.$parent.$broadcast('category-selected',category);
});
}
}
}
};
chartInstance=new Chart(ctx,config);
}
scope.$watch('chartData',function(newVal){
if(newVal){
$timeout(renderChart,100);
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}
};
}]);
})();