(function(){
'use strict';
angular.module('dashboardModule')
.service('dashboardService',['creditCardDataFactory','$q',function(creditCardDataFactory,$q){
var self=this;
self.loadDashboardData=function(){
return creditCardDataFactory.fetchAllCards().then(function(cards){
var kpis={
totalMonthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
currency:'USD',
lastUpdated:new Date().toISOString()
};
cards.forEach(function(card){
kpis.totalMonthlySpend+=card.monthlySpend||0;
kpis.totalCreditLimit+=card.totalCreditLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstanding+=card.outstandingAmount||0;
});
return{kpis:kpis,cards:cards};
});
};
self.refreshData=function(){
creditCardDataFactory.clearCache();
return self.loadDashboardData();
};
}]);
})();