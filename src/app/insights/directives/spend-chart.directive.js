(function(){
'use strict';
angular.module('spendingInsightsModule').directive('spendChart',spendChart);
spendChart.$inject=['$timeout'];
function spendChart($timeout){
return{
restrict:'E',
scope:{data:'=',onCategoryClick:'&'},
template:'<canvas id="spendPieChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>',
link:function(scope,element,attrs){
scope.chartLabels=[];
scope.chartData=[];
scope.chartOptions={responsive:true,maintainAspectRatio:false,onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=scope.chartLabels[index];
scope.onCategoryClick({category:category});
scope.$apply();
}
}};
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
scope.chartLabels=newData.map(function(d){return d.category;});
scope.chartData=newData.map(function(d){return d.totalAmount;});
}
});
}
};
}
})();