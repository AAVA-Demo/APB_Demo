(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',['CreditCardDataFactory','AuthService','KPIAggregationService','$q',function(CreditCardDataFactory,AuthService,KPIAggregationService,$q){
var self=this;
self.getDashboardKPIs=function(userId){
return AuthService.validateSession().then(function(){
return CreditCardDataFactory.fetchAllCardData(userId);
}).then(function(creditCardData){
return KPIAggregationService.calculateKPIs(creditCardData);
}).catch(function(error){
return $q.reject(error);
});
};
}]);
})();