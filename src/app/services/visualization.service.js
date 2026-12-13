(function(){
'use strict';
angular.module('creditCardApp').service('VisualizationService',['DataAggregationService',function(DataAggregationService){
const self=this;
self.generateChartConfig=function(aggregatedData){
if(!aggregatedData||!Array.isArray(aggregatedData))return null;
const labels=aggregatedData.map(cat=>cat.category);
const data=aggregatedData.map(cat=>cat.totalAmount);
const backgroundColor=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
return{chartType:'pie',labels:labels,datasets:[{label:'Spending by Category',data:data,backgroundColor:backgroundColor}],options:{responsive:true,maintainAspectRatio:false}};
};
}]);
})();