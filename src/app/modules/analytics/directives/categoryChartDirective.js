(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',['$timeout',function($timeout){
return{
restrict:'E',
scope:{
chartData:'=',
onCategoryClick:'&'
},
template:'<div class="chart-container">'+
'<canvas id="categoryChart" class="chart chart-pie" chart-data="chartData.data" chart-labels="chartData.labels" chart-colors="chartData.colors" chart-options="chartOptions" chart-click="handleClick"></canvas>'+
'</div>',
link:function(scope,element,attrs){
scope.chartOptions={
responsive:true,
maintainAspectRatio:true,
legend:{display:true,position:'right'},
tooltips:{enabled:true,callbacks:{label:function(tooltipItem,data){
var label=data.labels[tooltipItem.index]||'';
var value=data.datasets[0].data[tooltipItem.index]||0;
return label+': $'+value.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
}}}
};
scope.handleClick=function(points,evt){
if(points&&points.length>0){
var index=points[0]._index;
var category=scope.chartData.labels[index];
if(scope.onCategoryClick){
scope.onCategoryClick({category:category});
}
}
};
scope.$watch('chartData',function(newVal){
if(newVal){
$timeout(function(){
},100);
}
});
}
};
}]);
})();