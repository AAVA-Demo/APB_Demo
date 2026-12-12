(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['AnalyticsEngineService','VisualizationService',function(AnalyticsEngineService,VisualizationService){
var vm=this;vm.loading=true;vm.error=null;vm.chartData=null;vm.analyticsData=null;
var endDate=new Date();var startDate=new Date();startDate.setMonth(startDate.getMonth()-12);
var dateRange={startDate:startDate,endDate:endDate};
AnalyticsEngineService.getSpendingAnalytics(dateRange).then(function(data){vm.analyticsData=data;vm.chartData=VisualizationService.prepareChartData(data);vm.loading=false;}).catch(function(err){vm.error='Failed to load analytics';vm.loading=false;});
}]);
})();