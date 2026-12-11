(function(){
'use strict';
angular.module('dashboard.module').service('DashboardService',['KPIAggregationService',function(KPIAggregationService){
var self=this;
self.getKPIs=function(){
return KPIAggregationService.aggregateKPIs();
};
}]);
})();