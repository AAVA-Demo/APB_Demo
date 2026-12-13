(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',spendingChart);
function spendingChart(){
return{restrict:'E',scope:{chartType:'@',chartData:'<',chartLabels:'<',chartColors:'<',onSegmentClick:'&'},template:'<canvas id="{{chartId}}" class="chart chart-{{chartType}}" chart-data="chartData" chart-labels="chartLabels" chart-colors="chartColors" chart-options="chartOptions" chart-click="handleClick"></canvas>',link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
scope.chartOptions={responsive:true,maintainAspectRatio:false,legend:{display:true,position:'bottom'},onClick:function(evt,item){
if(item.length>0&&scope.onSegmentClick){
var index=item[0]._index;
var label=scope.chartLabels[index];
scope.onSegmentClick({category:label});
scope.$apply();
}
}};
}};
}
})();