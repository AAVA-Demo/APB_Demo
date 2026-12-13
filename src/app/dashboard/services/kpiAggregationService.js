(function(){
'use strict';
angular.module('dashboard').factory('kpiAggregationService',['cardDataService','$q',function(cardDataService,$q){
const service={};
service.getKPISummary=function(userId){
const deferred=$q.defer();
cardDataService.fetchAllCards(userId).then(function(cards){
const summary=cards.reduce(function(acc,card){
acc.totalCreditLimit+=card.creditLimit||0;
acc.totalAvailableCredit+=card.availableCredit||0;
acc.totalOutstanding+=card.outstandingAmount||0;
acc.monthlySpend+=card.currentMonthSpend||0;
return acc;
},{totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,monthlySpend:0,lastUpdated:new Date()});
deferred.resolve(summary);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return service;
}]);
})();