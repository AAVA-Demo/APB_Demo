(function(){
'use strict';
angular.module('dashboard').service('DashboardService',['$q','AuthService','CreditCardDataFactory','KPIAggregationService',function($q,AuthService,CreditCardDataFactory,KPIAggregationService){
this.loadKPIs=function(){
return AuthService.validateSession().then(function(auth){
return CreditCardDataFactory.fetchAllCards(auth.userId,auth.token);
}).then(function(cards){
return KPIAggregationService.aggregateKPIs(cards);
});
};
}]);
})();