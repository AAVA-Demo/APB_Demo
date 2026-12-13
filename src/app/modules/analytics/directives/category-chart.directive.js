(function(){
'use strict';
angular.module('spendingAnalytics').directive('categoryChart',['$timeout',function($timeout){
return{restrict:'E',scope:{data:'=',onDrillDown:'&'},template:'<canvas id="categoryChart" width="400" height="300"></canvas>',link:function(scope,element,attrs){
var chart=null;
var renderChart=function(){
if(!scope.data||scope.data.length===0){
element.find('canvas').replaceWith('<p class="text-center">No data available</p>');
return;
}
var canvas=element.find('canvas')[0];
if(!canvas)return;
var ctx=canvas.getContext('2d');
var labels=scope.data.map(function(d){return d.category;});
var amounts=scope.data.map(function(d){return d.totalAmount;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(chart){
chart.destroy();
}
chart=new Chart(ctx,{type:'doughnut',data:{labels:labels,datasets:[{data:amounts,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:false,legend:{position:'right'},onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
scope.$apply(function(){
scope.onDrillDown({category:category});
});
}
}}});
};
scope.$on('analytics:dataUpdated',function(event,data){
$timeout(function(){
renderChart();
},100);
});
scope.$watch('data',function(newVal,oldVal){
if(newVal){
$timeout(function(){
renderChart();
},100);
}
});
}};
}]);
})();