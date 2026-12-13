(function(){
'use strict';
angular.module('app.analytics').service('VisualizationService',VisualizationService);
VisualizationService.$inject=[];
function VisualizationService(){
this.generateChartConfig=function(summary){
var labels=[];
var data=[];
var backgroundColors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
angular.forEach(summary.categoryBreakdown,function(cat){
labels.push(cat.category);
data.push(cat.totalSpend);});
return{pieChart:{labels:labels,data:data,options:{responsive:true,maintainAspectRatio:false,legend:{position:'bottom'}},colors:backgroundColors},barChart:{labels:labels,data:[data],series:['Spending'],options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}},colors:['#36A2EB']}};
};
}
})();