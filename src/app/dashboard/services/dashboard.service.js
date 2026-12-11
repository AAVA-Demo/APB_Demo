(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',['DataAggregationService','$q',function(DataAggregationService,$q){
const service=this;
service.getKPIs=function(){
return DataAggregationService.aggregateCardData();
};
}]);
})();