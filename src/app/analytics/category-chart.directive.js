(function(){
'use strict';
angular.module('spendingAnalytics').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="chart-container"><canvas id="categoryChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas></div>',
link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.length){
scope.chartLabels=newData.map(d=>d.category);
scope.chartData=newData.map(d=>d.totalAmount);
scope.chartOptions={responsive:true,maintainAspectRatio:false,legend:{display:true,position:'bottom'}};
}
},true);
}
};
}]);
})();