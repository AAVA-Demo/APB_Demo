(function(){
'use strict';
angular.module('creditCardApp').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{categories:'=',trends:'='},
template:'<div><canvas id="spendingPieChart" class="chart chart-pie" chart-data="pieData" chart-labels="pieLabels" chart-options="pieOptions"></canvas></div>'+
'<div style="margin-top:20px;"><canvas id="spendingLineChart" class="chart chart-line" chart-data="lineData" chart-labels="lineLabels" chart-series="lineSeries" chart-options="lineOptions"></canvas></div>',
link:function(scope){
scope.$watch('categories',function(newData){
if(newData&&newData.length>0){
scope.pieLabels=newData.map(function(c){return c.category;});
scope.pieData=newData.map(function(c){return c.amount;});
scope.pieOptions={responsive:true,maintainAspectRatio:true,legend:{display:true,position:'right'}};
}
});
scope.$watch('trends',function(newData){
if(newData&&newData.length>0){
scope.lineLabels=newData.map(function(t){return t.month;});
scope.lineSeries=['Total Spend'];
scope.lineData=[newData.map(function(t){return t.totalSpend;})];
scope.lineOptions={responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}};
}
});
}
};
}]);
})();