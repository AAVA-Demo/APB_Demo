(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',[function(){
return{
restrict:'E',
scope:{data:'='},
template:'<canvas id="categoryChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>',
link:function(scope){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
scope.chartLabels=newData.map(function(c){return c.category;});
scope.chartData=newData.map(function(c){return c.amount;});
scope.chartOptions={responsive:true,maintainAspectRatio:true,legend:{display:true,position:'bottom'}};
}
});
}
};
}]);
})();