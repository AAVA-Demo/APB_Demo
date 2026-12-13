(function(){
'use strict';
angular.module('dashboardModule').service('DataAggregationService',['$q','CreditCardDataFactory','TransactionDataFactory',function($q,CreditCardDataFactory,TransactionDataFactory){
var self=this;
self.fetchDashboardData=function(){
var currentMonth=new Date().toISOString().slice(0,7);
return $q.all({cards:CreditCardDataFactory.getCards(),transactions:TransactionDataFactory.getTransactions(currentMonth)});
};
}]);
})();