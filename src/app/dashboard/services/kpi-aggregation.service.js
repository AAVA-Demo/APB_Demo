(function(){
'use strict';
angular.module('creditCard.dashboard').service('KpiAggregationService',['DashboardApiFactory','CreditCardDataService',function(DashboardApiFactory,CreditCardDataService){
var cachedKpis=null;
this.getKpis=function(){
return DashboardApiFactory.fetchKpis().$promise.then(function(data){
cachedKpis=data;
return cachedKpis;
}).catch(function(err){
console.error('Error fetching KPIs:',err);
throw err;
});
};
this.getCachedKpis=function(){
return cachedKpis;
};
}]);
})();