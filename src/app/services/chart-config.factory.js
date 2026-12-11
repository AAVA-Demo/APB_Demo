(function(){
'use strict';
angular.module('creditCardApp').factory('ChartConfigFactory',[function(){
var service={getChartConfig:getChartConfig};
return service;
function getChartConfig(chartType){
var configs={categoryPie:{type:'pie',options:{responsive:true,maintainAspectRatio:false,legend:{display:true,position:'right'},onClick:function(evt,item){if(item&&item.length>0){var index=item[0]._index;angular.element(document).injector().get('$rootScope').$broadcast('categoryDrillDown',index);}}}},monthlyLine:{type:'line',options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]},onClick:function(evt,item){if(item&&item.length>0){var index=item[0]._index;angular.element(document).injector().get('$rootScope').$broadcast('monthDrillDown',index);}}}}};
return configs[chartType]||{};
}
}]);
})();