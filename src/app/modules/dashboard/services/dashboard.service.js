(function(){
'use strict';
angular.module('dashboard').service('DashboardService',['$http','$q','CardDataFactory','TransactionFactory',function($http,$q,CardDataFactory,TransactionFactory){
var self=this;
self.getKPIData=function(userId){
var deferred=$q.defer();
$q.all([CardDataFactory.getAllCards(userId),TransactionFactory.getMonthlySpend(userId,self._getCurrentMonth())]).then(function(results){
var cardSummaries=results[0];
var monthlySpend=results[1];
var kpiData=self._aggregateKPIs(cardSummaries,monthlySpend,userId);
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.refreshKPIData=function(userId){
return self.getKPIData(userId);
};
self._aggregateKPIs=function(cardSummaries,monthlySpend,userId){
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstanding=0;
var cardCount=cardSummaries.length;
for(var i=0;i<cardSummaries.length;i++){
var card=cardSummaries[i];
if(card.status==='Active'){
totalCreditLimit+=card.creditLimit||0;
totalAvailableCredit+=card.availableCredit||0;
totalOutstanding+=card.outstandingBalance||0;
}
}
return{
userId:userId,
monthlySpend:monthlySpend.totalSpend||0,
totalCreditLimit:totalCreditLimit,
availableCredit:totalAvailableCredit,
outstandingAmount:totalOutstanding,
lastUpdated:new Date(),
cardCount:cardCount
};
};
self._getCurrentMonth=function(){
var now=new Date();
var year=now.getFullYear();
var month=(now.getMonth()+1).toString().padStart(2,'0');
return year+'-'+month;
};
}]);
})();