(function(){
'use strict';
angular.module('creditCardApp').factory('DashboardKpiService',['KpiCalculationService',function(KpiCalculationService){
return{
calculateKPIs:function(cards){
return KpiCalculationService.calculateKPIs(cards);
}
};
}]);
})();