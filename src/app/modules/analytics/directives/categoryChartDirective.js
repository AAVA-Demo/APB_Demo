(function(){
'use strict';
angular.module('spendingAnalyticsModule').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{
data:'='
},
template:'<canvas id="categoryChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>',
link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.categoryBreakdown){
scope.chartLabels=newData.categoryBreakdown.map(function(item){return item.category;});
scope.chartData=newData.categoryBreakdown.map(function(item){return item.total;});
scope.chartOptions={responsive:true,maintainAspectRatio:false,legend:{display:true,position:'bottom'}};
}
});
}
};
}]);
})();