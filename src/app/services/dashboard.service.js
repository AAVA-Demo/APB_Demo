(function(){
'use strict';
angular.module('creditCardApp')
.service('DashboardService',['CreditCardDataService','KPIAggregatorFactory','$q',function(CreditCardDataService,KPIAggregatorFactory,$q){
var self=this;
self.loadDashboardData=function(){
return CreditCardDataService.getAllCards().then(function(cards){
var kpis=KPIAggregatorFactory.calculateKPIs(cards);
return{kpis:kpis,cards:cards};
},function(error){
return $q.reject(error);
});
};
}]);
})();