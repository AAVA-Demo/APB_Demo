(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',categoryChart);
categoryChart.$inject=['$timeout'];
function categoryChart($timeout){
return{
restrict:'E',
scope:{data:'=',onSelect:'&'},
template:'<canvas id="categoryPieChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions" chart-click="handleClick"></canvas>',
link:function(scope,element,attrs){
scope.chartLabels=[];
scope.chartData=[];
scope.chartOptions={responsive:true,maintainAspectRatio:false,onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=scope.chartLabels[index];
scope.onSelect({category:category});
scope.$apply();
}
}};
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
scope.chartLabels=newData.map(function(d){return d.category;});
scope.chartData=newData.map(function(d){return d.totalSpend;});
}
});
}
};
}
})();